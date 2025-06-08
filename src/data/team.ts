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
    name: "Alex Chen",
    role: "Creative Director",
    bio: "Visionary leader with 15 years of experience in game design and creative direction, passionate about pushing the boundaries of interactive storytelling.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    social: {
      twitter: "alexchen_games",
      linkedin: "alexchen-creative",
    },
    specialties: [
      "Game Design",
      "Creative Vision",
      "Team Leadership",
      "Story Development",
    ],
  },
  {
    id: "2",
    name: "Sarah Rodriguez",
    role: "Lead Developer",
    bio: "Full-stack developer passionate about creating seamless gaming experiences and optimized performance with cutting-edge technology.",
    avatar:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
    social: {
      github: "sarah-dev-games",
      linkedin: "sarah-rodriguez-dev",
    },
    specialties: [
      "Game Engine Development",
      "Performance Optimization",
      "Technical Architecture",
      "AI Systems",
    ],
  },
  {
    id: "3",
    name: "Marcus Johnson",
    role: "Art Director",
    bio: "Digital artist specializing in concept art, 3D modeling, and creating immersive visual experiences that bring game worlds to life.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    social: {
      twitter: "marcus_artgames",
      linkedin: "marcus-johnson-art",
    },
    specialties: [
      "Concept Art",
      "3D Modeling",
      "Visual Effects",
      "Environment Design",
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
