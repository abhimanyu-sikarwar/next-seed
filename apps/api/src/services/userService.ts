import { User, IUserDocument } from '../models/User';
import { UserUpdateRequest } from '../types';
import { logger } from '../utils/logger';

export class UserService {
    async getUserById(userId: string): Promise<IUserDocument | null> {
        return User.findById(userId).select('-password -refreshToken -apiKey');
    }

    async updateUser(userId: string, updates: UserUpdateRequest): Promise<IUserDocument> {
        const user = await User.findByIdAndUpdate(
            userId,
            { ...updates, updatedAt: new Date() },
            { new: true, runValidators: true }
        ).select('-password -refreshToken -apiKey');

        if (!user) {
            throw new Error('User not found');
        }

        return user;
    }


    async deleteUser(userId: string): Promise<void> {
        const user = await User.findById(userId);
        if (!user) {
            throw new Error('User not found');
        }

        // Soft delete user and all associated data
        user.isActive = false;
        await user.save();

    }

    async getUserStats(userId: string): Promise<any> {
        try {
           
            // Get recent activity (last 30 days)
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);


            return {
               
                recentActivity: {
                }
            };
        } catch (error) {
            logger.error('Error getting user stats:', error);
            throw new Error('Failed to get user statistics');
        }
    }

}