import type {
  AppointmentStatus,
  Database,
} from "@/lib/types/database";

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Business = Database["public"]["Tables"]["businesses"]["Row"];
export type Service = Database["public"]["Tables"]["services"]["Row"];
export type BusinessHour = Database["public"]["Tables"]["business_hours"]["Row"];
export type Customer = Database["public"]["Tables"]["customers"]["Row"];
export type Appointment = Database["public"]["Tables"]["appointments"]["Row"];

export type AppointmentWithCustomer = Appointment & {
  customers: Pick<Customer, "name" | "email" | "phone"> | null;
};

export type AppointmentDetail = Appointment & {
  customers: Pick<Customer, "name" | "email" | "phone"> | null;
  businesses: Pick<Business, "name" | "slug" | "timezone" | "address"> | null;
};

export type PublicBusiness = Pick<
  Business,
  | "id"
  | "name"
  | "slug"
  | "category"
  | "description"
  | "phone"
  | "email"
  | "address"
  | "timezone"
  | "currency"
  | "is_published"
>;

export type PublicService = Pick<
  Service,
  | "id"
  | "name"
  | "description"
  | "duration_minutes"
  | "price"
  | "currency"
>;

export type AppointmentFilter = "upcoming" | "past" | "cancelled" | "all";

export type BookingDate = {
  iso: string;
  weekday: string;
  day: string;
  month: string;
  isToday: boolean;
};

export type TimeSlot = {
  start: string;
  end: string;
  label: string;
};

export type { AppointmentStatus };
