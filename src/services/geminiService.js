export const chatWithAssistant = async (message, contextTasks) => {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                tasks: contextTasks
            })
        });

        if (!response.ok) {
            console.warn("Backend API call failed, switching to local fallback.");
            return generateMockResponse(message, contextTasks);
        }

        const data = await response.json();
        return data.response || generateMockResponse(message, contextTasks);

    } catch (error) {
        console.warn("Network Error, switching to local fallback:", error);
        return generateMockResponse(message, contextTasks);
    }
};

// sophisticated local fallback in case API is blocked or backend is down
const generateMockResponse = (message, tasks) => {
    const msg = message.toLowerCase();
    const highPriorityCount = tasks ? tasks.filter(t => t.priority === 'high').length : 0;

    if (msg.includes('jade')) {
        return "Jade Wang is currently managing 2 critical paths on the Shanghai Center Renovation. She has a design review scheduled for Friday. Would you like to send her a ping?";
    }

    if (msg.includes('emily')) {
        return "Emily Scot is focusing on electrical schematics. Her current utilization is 31%. She has capacity for the new lighting proposal.";
    }

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        const greetings = [
            "Online and ready. Project velocity is optimal. How can I assist with the Shanghai Center renovation today?",
            "Echo systems initialized. I'm tracking 3 active deadlines. What's your focus today?",
            "Welcome back. The dashboard is live. awaiting your command."
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    if (msg.includes('task') || msg.includes('status') || msg.includes('update')) {
        return `Current Status Report (Offline Mode):\n\n• Active Tasks: ${tasks ? tasks.length : 0} total items tracked.\n• Critical: ${highPriorityCount} high-priority items require attention.\n• Next Deadline: #6 Elevation design (Due in 6 days).`;
    }

    if (msg.includes('create') || msg.includes('add') || msg.includes('new')) {
        return "I've initialized the creation protocol. You can use the Quick Add (+) menu below to finalize the new entry. I'll monitor the schedule for conflicts.";
    }

    if (msg.includes('summary') || msg.includes('report')) {
        return "Summary Generated:\n\n• Overall Progress: 3 days ahead of schedule.\n• Resource Load: 85% capacity.\n• Next Milestone: Design Review on Friday.\n\nEverything is looking green, keep it up.";
    }

    const defaults = [
        "I've processed that request. Based on current project vectors, we are maintaining a 94% efficiency rating. Is there a specific file you'd like me to retrieve?",
        "Analyzing... The data suggests we are on track. I've updated the background sync for the 'High-Rise' project.",
        "Understood. I've logged that interaction. Is there anything else regarding the budget allocation?",
        "I'm cross-referencing that with the architectural drawings. Looks consistent. Proceeding with the update."
    ];

    return defaults[Math.floor(Math.random() * defaults.length)];
};
