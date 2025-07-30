import { UserFirebaseAuth } from "@/core/auth/interface/user";
import { Timestamp } from "firebase/firestore";

export interface UserProfileData extends UserFirebaseAuth {
    phone?: string;
    photoURL?: string;
    docPhotoURL?: string;
    preferences?: {
      notifications?: boolean;
    };
    createdAt: Timestamp;
    updatedAt: Timestamp;
  }