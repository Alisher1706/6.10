import { Auth } from "../model/auth.model.js";
import { Profile } from "../model/profile.model.js";
import { CustomErrorHandler } from "../utils/custom-error-handler.js";
// Profilni olish
export const getProfile = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw CustomErrorHandler.UnAuthorized("User not authenticated");
        }
        const profile = await Profile.findOne({
            where: { userId },
            include: [
                {
                    model: Auth,
                    as: "user",
                    attributes: ['id', 'username', 'email', 'role', 'isVerified', 'createdAt']
                },
            ],
        });
        if (!profile) {
            const user = await Auth.findByPk(userId, {
                attributes: ['id', 'username', 'email', 'role', 'isVerified', 'createdAt']
            });
            if (!user) {
                throw CustomErrorHandler.NotFound("User not found");
            }
            return res.status(200).json({
                success: true,
                data: {
                    userId,
                    user,
                    message: "Profile not created yet"
                },
            });
        }
        return res.status(200).json({
            success: true,
            data: profile,
        });
    }
    catch (error) {
        next(error);
    }
};
// Profilni yangilash
export const updateProfile = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        const { fullName, phone, address, dateOfBirth, gender } = req.body;
        if (!userId) {
            throw CustomErrorHandler.UnAuthorized("User not authenticated");
        }
        const user = await Auth.findByPk(userId);
        if (!user) {
            throw CustomErrorHandler.NotFound("User not found");
        }
        // Telefon raqami boshqa userda borligini tekshirish
        if (phone) {
            const existingProfile = await Profile.findOne({
                where: {
                    phone,
                    userId: { $ne: userId }
                },
            });
            if (existingProfile) {
                throw CustomErrorHandler.Conflict("This phone number is already registered");
            }
        }
        // Profilni topish yoki yaratish
        let profile = await Profile.findOne({ where: { userId } });
        // Tozalangan ma'lumotlar objecti
        const profileData = {};
        if (fullName !== undefined)
            profileData.fullName = fullName;
        if (phone !== undefined)
            profileData.phone = phone;
        if (address !== undefined)
            profileData.address = address;
        if (dateOfBirth !== undefined)
            profileData.dateOfBirth = dateOfBirth ? new Date(dateOfBirth) : null;
        if (gender !== undefined)
            profileData.gender = gender;
        if (!profile) {
            // YANGI PROFIL YARATISH - har bir fieldni alohida kiritamiz
            profile = await Profile.create({
                userId,
                fullName: profileData.fullName || null,
                phone: profileData.phone || null,
                address: profileData.address || null,
                dateOfBirth: profileData.dateOfBirth || null,
                gender: profileData.gender || null,
            });
        }
        else {
            // Profilni yangilash
            await profile.update(profileData);
        }
        // Yangilangan profildi to'liq olish
        const updatedProfile = await Profile.findOne({
            where: { userId },
            include: [
                {
                    model: Auth,
                    as: "user",
                    attributes: ['id', 'username', 'email', 'role', 'isVerified', 'createdAt']
                },
            ],
        });
        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedProfile,
        });
    }
    catch (error) {
        next(error);
    }
};
// Profile stats
export const getProfileStats = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw CustomErrorHandler.UnAuthorized("User not authenticated");
        }
        const profile = await Profile.findOne({ where: { userId } });
        if (!profile) {
            return res.status(200).json({
                success: true,
                data: {
                    hasProfile: false,
                    message: "Profile not created yet"
                }
            });
        }
        return res.status(200).json({
            success: true,
            data: {
                hasProfile: true,
                profile: profile.toJSON()
            }
        });
    }
    catch (error) {
        next(error);
    }
};
// Avatar yuklash (agar kerak bo'lsa)
export const uploadAvatar = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw CustomErrorHandler.UnAuthorized("User not authenticated");
        }
        if (!req.file) {
            throw CustomErrorHandler.BadRequest("No file uploaded");
        }
        const avatarUrl = `/uploads/${req.file.filename}`;
        let profile = await Profile.findOne({ where: { userId } });
        if (!profile) {
            // Profil yo'q bo'lsa, faqat avatar bilan yaratamiz
            profile = await Profile.create({
                userId,
                avatar: avatarUrl
            });
        }
        else {
            // Profilni yangilash
            await profile.update({ avatar: avatarUrl });
        }
        return res.status(200).json({
            success: true,
            message: "Avatar uploaded successfully",
            data: { avatar: avatarUrl }
        });
    }
    catch (error) {
        next(error);
    }
};
// Profilni o'chirish (faqat o'zi yoki admin uchun)
export const deleteProfile = async (req, res, next) => {
    try {
        const userId = req.user?.id;
        const profileId = parseInt(req.params.id);
        if (!userId) {
            throw CustomErrorHandler.UnAuthorized("User not authenticated");
        }
        if (isNaN(profileId)) {
            throw CustomErrorHandler.BadRequest("Invalid profile ID");
        }
        const profile = await Profile.findByPk(profileId);
        if (!profile) {
            throw CustomErrorHandler.NotFound("Profile not found");
        }
        // Faqat o'z profili yoki admin o'chira oladi
        const user = await Auth.findByPk(userId);
        if (!user) {
            throw CustomErrorHandler.NotFound("User not found");
        }
        if (profile.userId !== userId && user.role !== 'admin' && user.role !== 'superadmin') {
            throw CustomErrorHandler.Forbidden("You can only delete your own profile");
        }
        await profile.destroy();
        return res.status(200).json({
            success: true,
            message: "Profile deleted successfully"
        });
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=profile.ctr.js.map