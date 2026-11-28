import Activity from '../models/Activity';
import mockStore from './mockStore';

/**
 * LOG USER ACTIVITY
 * @param userId - ID of the user performing the action
 * @param action - Short description of the action (e.g., 'LOGIN', 'DESIGN_SAVED')
 * @param details - Detailed metadata or message
 */
export const logActivity = async (userId: any, action: string, details?: string) => {
    try {
        if (global.isSimulationMode) {
            console.log(`[SIM_LOG] USER:${userId} | ACTION:${action} | DETAILS:${details}`);
            mockStore.addActivity(userId, action, details);
            return;
        }

        const newActivity = new Activity({
            user: userId,
            action,
            details
        });

        await newActivity.save();
    } catch (err: any) {
        console.error("ACTIVITY_LOGGING_FAILED:", err.message);
    }
};
