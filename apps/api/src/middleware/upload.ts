import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure upload directories exist
const uploadsDir = path.join(process.cwd(), 'uploads');
const photosDir = path.join(uploadsDir, 'photos');
const documentsDir = path.join(uploadsDir, 'documents');

[uploadsDir, photosDir, documentsDir].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Storage configuration for photos
const photoStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        console.log(file, '<< file being uploaded in filename function');
        cb(null, photosDir);
    },
    filename: (req, file, cb) => {
        console.log(file, '<< file being uploaded in filename function');
        
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
        const ext = path.extname(file.originalname);
        cb(null, `photo-${uniqueSuffix}${ext}`);
    }
});

// Storage configuration for documents
const documentStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, documentsDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
        const ext = path.extname(file.originalname);
        cb(null, `document-${uniqueSuffix}${ext}`);
    }
});

// File filter for photos
const photoFileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    console.log(file, '<< file being uploaded');
    
    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/heic', 'image/webp'];

    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only JPEG, JPG, PNG, HEIC, and WebP are allowed.'));
    }
};

// File filter for documents
const documentFileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedMimes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only PDF, DOC, and DOCX are allowed.'));
    }
};

// Photo upload middleware (max 10MB, max 10 files)
export const uploadPhotos = multer({
    storage: photoStorage,
    fileFilter: photoFileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
        files: 10
    }
});

// Document upload middleware (max 5MB, single file)
export const uploadDocument = multer({
    storage: documentStorage,
    fileFilter: documentFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB
    }
});

// Memory storage for CSV imports (no disk write needed)
export const uploadCSV = multer({
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only CSV files are allowed.'));
        }
    },
    limits: {
        fileSize: 2 * 1024 * 1024 // 2MB
    }
});
