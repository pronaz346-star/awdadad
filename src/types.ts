export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  icon?: string;
  bio: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  description: string;
  speakerId?: string;
}

export interface EventDetails {
  title: string;
  tagline: string;
  date: string;
  location: string;
  description: string;
}
