import { Subject } from "../types";

export const MOCK_SUBJECTS: Subject[] = [
    {
        id: 1,
        code: "CS101",
        name: "Introduction to Computer Science",
        department: "CS",
        description: "An introductory course covering the fundamentals of computing and programming.",
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        code: "MATH201",
        name: "Linear Algebra",
        department: "Math",
        description: "Study of vectors, matrices, and linear transformations.",
        createdAt: new Date().toISOString(),
    },
    {
        id: 3,
        code: "ENG101",
        name: "English Composition",
        department: "English",
        description: "Development of critical thinking and writing skills through various rhetorical modes.",
        createdAt: new Date().toISOString(),
    },
];
