function QuestMaster() {
    return (
        <div className="quest-master">
            <div className="npc-avatar">
                <div className="npc-head"></div>
                <div className="npc-body"></div>
            </div>

            <div className="npc-dialogue">
                <div className="npc-name">
                    QUEST MASTER
                </div>

                <div className="npc-text">
                    Welcome, Programmer.
                    Your next challenge awaits.
                </div>

                <div className="npc-hint">
                    Complete missions to earn XP
                    and unlock your journey.
                </div>
            </div>
        </div>
    );
}

export default QuestMaster;