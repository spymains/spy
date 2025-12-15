// ========================================
// ETERNAL GRIND - Quest System
// ========================================

class QuestSystem {
    constructor(game) {
        this.game = game;
        this.player = null;
        this.activeQuests = [];
        this.completedQuests = [];
        this.dailyQuest = null;
        this.weeklyQuest = null;
        this.lastDailyReset = 0;
        this.lastWeeklyReset = 0;
    }

    // Initialize
    init(player) {
        this.player = player;
        this.checkDailyWeeklyReset();
    }

    // Get a new quest
    getNewQuest() {
        if (!this.player) return null;

        if (this.activeQuests.length >= CONSTANTS.MAX_ACTIVE_QUESTS) {
            if (this.game.events) {
                this.game.events.emit('questLimitReached', {});
            }
            return null;
        }

        const zone = ZoneData.getZone(this.player.currentZone);
        const quest = QuestGenerator.generateQuest(
            this.player.currentZone,
            this.player.level,
            zone
        );

        if (quest) {
            this.activeQuests.push(quest);

            if (this.game.events) {
                this.game.events.emit('questAccepted', { quest });
            }
        }

        return quest;
    }

    // Update quest progress
    updateProgress(type, targetId, amount = 1) {
        if (!this.player) return;

        let updated = false;

        this.activeQuests.forEach(quest => {
            if (quest.isComplete) return;

            let shouldUpdate = false;

            switch (quest.type) {
                case 'kill':
                    // Kill quests progress on any kill if no specific target, or matching target
                    if (type === 'kill' && (!quest.target || quest.target === targetId)) {
                        shouldUpdate = true;
                    }
                    break;
                case 'boss':
                    if (type === 'boss' && quest.target === targetId) {
                        shouldUpdate = true;
                    }
                    break;
                case 'collect':
                    if (type === 'collect' && quest.target === targetId) {
                        shouldUpdate = true;
                    }
                    break;
                case 'explore':
                    // Explore quests progress on any kill in the target zone
                    if (type === 'kill' && quest.zone === this.player.currentZone) {
                        shouldUpdate = true;
                    }
                    break;
            }

            if (shouldUpdate) {
                quest.progress += amount;
                updated = true;

                if (quest.progress >= quest.requirement) {
                    this.completeQuest(quest);
                } else if (this.game.events) {
                    this.game.events.emit('questProgress', { quest });
                }
            }
        });

        // Update daily/weekly quests
        if (this.dailyQuest && !this.dailyQuest.isComplete) {
            if (this.dailyQuest.type === type ||
                (this.dailyQuest.type === 'kill' && type === 'kill')) {
                this.dailyQuest.progress += amount;

                if (this.dailyQuest.progress >= this.dailyQuest.requirement) {
                    this.completeDailyWeekly(this.dailyQuest, 'daily');
                }
            }
        }

        if (this.weeklyQuest && !this.weeklyQuest.isComplete) {
            if (this.weeklyQuest.type === type) {
                this.weeklyQuest.progress += amount;

                if (this.weeklyQuest.progress >= this.weeklyQuest.requirement) {
                    this.completeDailyWeekly(this.weeklyQuest, 'weekly');
                }
            }
        }

        return updated;
    }

    // Complete a quest
    completeQuest(quest) {
        quest.isComplete = true;

        // Grant rewards
        if (quest.rewards) {
            if (quest.rewards.gold) {
                this.player.addGold(quest.rewards.gold);
            }
            if (quest.rewards.exp) {
                this.player.gainExp(quest.rewards.exp);
            }
            if (quest.rewards.gems) {
                this.player.addGems(quest.rewards.gems);
            }
            if (quest.rewards.bonusItem) {
                const item = ItemGenerator.generateItem(
                    Math.ceil(this.player.level / 10)
                );
                if (item) {
                    this.game.inventorySystem?.addItem(item);
                }
            }
        }

        // Update statistics
        this.player.statistics.questsCompleted++;

        // Move to completed
        this.completedQuests.push({
            ...quest,
            completedAt: Date.now()
        });

        // Remove from active
        this.activeQuests = this.activeQuests.filter(q => q.id !== quest.id);

        if (this.game.events) {
            this.game.events.emit('questCompleted', { quest });
        }
    }

    // Complete daily/weekly quest
    completeDailyWeekly(quest, type) {
        quest.isComplete = true;

        // Grant rewards
        if (quest.rewards) {
            if (quest.rewards.gold) this.player.addGold(quest.rewards.gold);
            if (quest.rewards.exp) this.player.gainExp(quest.rewards.exp);
            if (quest.rewards.gems) this.player.addGems(quest.rewards.gems);
        }

        if (this.game.events) {
            this.game.events.emit(type + 'QuestCompleted', { quest });
        }
    }

    // Abandon a quest
    abandonQuest(questId) {
        const index = this.activeQuests.findIndex(q => q.id === questId);
        if (index === -1) return false;

        const quest = this.activeQuests.splice(index, 1)[0];

        if (this.game.events) {
            this.game.events.emit('questAbandoned', { quest });
        }

        return true;
    }

    // Check if daily/weekly should reset
    checkDailyWeeklyReset() {
        const now = Date.now();
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayMs = today.getTime();

        // Daily reset at midnight
        if (!this.dailyQuest || this.lastDailyReset < todayMs) {
            this.dailyQuest = QuestGenerator.getDailyQuest();
            this.lastDailyReset = now;

            if (this.game.events) {
                this.game.events.emit('dailyQuestReset', { quest: this.dailyQuest });
            }
        }

        // Weekly reset on Monday
        const dayOfWeek = today.getDay();
        const daysSinceMonday = (dayOfWeek + 6) % 7;
        const monday = new Date(today);
        monday.setDate(today.getDate() - daysSinceMonday);
        const mondayMs = monday.getTime();

        if (!this.weeklyQuest || this.lastWeeklyReset < mondayMs) {
            this.weeklyQuest = QuestGenerator.getWeeklyQuest();
            this.lastWeeklyReset = now;

            if (this.game.events) {
                this.game.events.emit('weeklyQuestReset', { quest: this.weeklyQuest });
            }
        }
    }

    // Get active quests
    getActiveQuests() {
        return this.activeQuests;
    }

    // Get quest by ID
    getQuest(questId) {
        return this.activeQuests.find(q => q.id === questId);
    }

    // Get daily quest
    getDailyQuest() {
        this.checkDailyWeeklyReset();
        return this.dailyQuest;
    }

    // Get weekly quest
    getWeeklyQuest() {
        this.checkDailyWeeklyReset();
        return this.weeklyQuest;
    }

    // Get quest stats
    getQuestStats() {
        return {
            active: this.activeQuests.length,
            maxActive: CONSTANTS.MAX_ACTIVE_QUESTS,
            completed: this.completedQuests.length,
            totalCompleted: this.player?.statistics.questsCompleted || 0
        };
    }

    // Get save data
    getSaveData() {
        return {
            activeQuests: this.activeQuests,
            completedQuests: this.completedQuests,
            dailyQuest: this.dailyQuest,
            weeklyQuest: this.weeklyQuest,
            lastDailyReset: this.lastDailyReset,
            lastWeeklyReset: this.lastWeeklyReset
        };
    }

    // Load save data
    loadSaveData(data) {
        if (data.activeQuests) this.activeQuests = data.activeQuests;
        if (data.completedQuests) this.completedQuests = data.completedQuests;
        if (data.dailyQuest) this.dailyQuest = data.dailyQuest;
        if (data.weeklyQuest) this.weeklyQuest = data.weeklyQuest;
        if (data.lastDailyReset) this.lastDailyReset = data.lastDailyReset;
        if (data.lastWeeklyReset) this.lastWeeklyReset = data.lastWeeklyReset;

        // Check for resets after loading
        this.checkDailyWeeklyReset();
    }
}

// Export
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QuestSystem };
}
