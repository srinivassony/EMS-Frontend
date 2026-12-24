export interface Employee {
    id: number;
    name: string;
    email: string;
    password: string;
    profilePhoto?: Blob
    role: string
    department?: string
    preferences?: Preferences
    documents?: Documents[]
    education?: Education[]
    createdAt: Date
    createdBy: string
    updatedAt?: Date
    updatedBy?: string
    isDelete?: boolean
}

export interface Preferences {
    addressLine1: string
    addressLine2?: string
    pincode: number
    state: string
    city: string
    country: string
}

export interface Documents {
    IdProof: string
    IdProofPhoto: Blob
}

export interface DocumentNames {
    name: string
}[]

export interface Education {
    educationValue: string
    details: EducationDetails
}

export interface EducationName {
    educationName: string
}[]

export interface EducationDetails {
    fromDate: Date
    toDate: Date
    educationProofPhoto: Blob
}