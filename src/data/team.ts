export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
  specialties: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Avdesh Mathur",
    role: "Founder & CEO",
    bio: "Visionary leader with extensive experience in game development and business strategy, driving innovation and growth at Infinity Games Studio.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    social: {
      twitter: "avdesh_mathur",
      linkedin: "avdesh-mathur",
    },
    specialties: [
      "Strategic Leadership",
      "Game Development",
      "Business Growth",
      "Innovation",
    ],
  },
  {
    id: "2",
    name: "Krishna Mathur",
    role: "CFO",
    bio: "Financial expert with a strong background in gaming industry finance, ensuring sustainable growth and strategic financial planning.",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    social: {
      linkedin: "krishna-mathur",
    },
    specialties: [
      "Financial Strategy",
      "Risk Management",
      "Investment Planning",
      "Business Development",
    ],
  },
  {
    id: "3",
    name: "Nitesh Mathur",
    role: "COO",
    bio: "Operations leader focused on optimizing game development processes and ensuring efficient delivery of high-quality gaming experiences.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    social: {
      linkedin: "nitesh-mathur",
    },
    specialties: [
      "Operations Management",
      "Process Optimization",
      "Team Leadership",
      "Quality Assurance",
    ],
  },
  {
    id: "4",
    name: "Emily Park",
    role: "Game Designer",
    bio: "Gameplay designer focused on creating engaging mechanics and memorable player experiences through innovative game design principles.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    social: {
      twitter: "emily_gamedesign",
      linkedin: "emily-park-gamedesign",
    },
    specialties: [
      "Gameplay Mechanics",
      "Level Design",
      "Player Experience",
      "Game Balance",
    ],
  },
];

export const getTeamMemberById = (id: string) => {
  return teamMembers.find((member) => member.id === id);
};

export const getTeamByRole = (role: string) => {
  return teamMembers.filter((member) =>
    member.role.toLowerCase().includes(role.toLowerCase()),
  );
};
