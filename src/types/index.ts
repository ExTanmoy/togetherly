export interface CommunityActionCard {
  id: number;
  badge: string;
  title: string;
  location: string;
  image: string;
  alt: string;
}


export type TEventCategory =
  | "Tech Literacy"
  | "Senior Care"
  | "Animal Welfare"
  | "Education"
  | "Health Camp"
  | "Food Drive"
  | "Plantation"
  | "Cleanup"
  | "Winter Relief"
  | "Donation";
  
export interface IEventCard {
  _id?: string;
  title: string;
  category: TEventCategory;
  date: string;
  location: string;
  imageUrl?: string;
  description?: string;
  organizerEmail?: string;
  organizerName?: string;
}

export interface IEventDetails extends IEventCard {
  time?: string;
  status?: string;
  organizerName?: string;
}

export type EventFetchResult =
  | { status: "success"; event: IEventDetails }
  | { status: "not-found" }
  | { status: "error" };