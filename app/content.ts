import type { StaticImageData } from "next/image";
import collegeMarksPhone from "./images/college-marks-phone.webp";
import collegeTimetable from "./images/college-timetable.webp";
import officeFeed from "./images/office-feed.webp";

/** All the wording that is likely to change lives in this file. */

export const company = {
  name: "Chokhani Tech Solutions",
  email: "daksh.anindian26@gmail.com",
  description:
    "Chokhani Tech Solutions makes Kaarya, a private app for tasks and daily work. One version is for offices and one is for colleges. Try both demos in your browser.",
};

export type Product = {
  id: string;
  name: string;
  summary: string;
  features: { title: string; text: string }[];
  demoUrl: string;
  demoNote: string;
  screen: { src: StaticImageData; alt: string };
  phone?: { src: StaticImageData; alt: string };
};

export const products: Product[] = [
  {
    id: "office",
    name: "Kaarya for offices",
    summary:
      "Write an instruction in someone’s feed, the way you would message them. Kaarya turns it into a task with a deadline, a priority and a full history.",
    features: [
      { title: "See what is stuck", text: "Pending, in progress, done and overdue, for every person, on one dashboard." },
      { title: "Give work to a group", text: "Everyone gets their own copy, or one person finishes it for all." },
      { title: "Never chase routine jobs", text: "Tasks repeat on their own, and reminders continue until the work is done." },
      { title: "Report in Excel", text: "Pull up a report when you need one and export it to a spreadsheet." },
    ],
    demoUrl: "https://developerdoodles.github.io/Kaarya-demo/",
    demoNote: "Sign in with one click as an administrator or an employee.",
    screen: { src: officeFeed, alt: "Kaarya’s assignment feed: a list of staff on the left, and one person’s tasks with a box for writing a new one" },
  },
  {
    id: "college",
    name: "Kaarya for colleges",
    summary:
      "Internal marks, timetables, announcements and tasks for a whole department, with the right view for the head of department, faculty and students.",
    features: [
      { title: "Marks, released when ready", text: "Faculty enter internal (CIE) marks and choose when students see them. Students see only their own." },
      { title: "Labs set their own scheme", text: "Each lab picks its components and the total it is marked out of." },
      { title: "One place for the timetable", text: "Periods, labs and batches, with announcements for a section or for everyone." },
      { title: "Ready for a full department", text: "Load-tested with 400 students and 80 faculty using it at once." },
    ],
    demoUrl: "https://developerdoodles.github.io/kaaryaCollege-demo/",
    demoNote: "Sign in with one click as faculty, head of department or a student.",
    screen: { src: collegeTimetable, alt: "Kaarya’s weekly timetable for one section, with classes, labs and library periods" },
    phone: { src: collegeMarksPhone, alt: "A student’s released internal marks on a phone" },
  },
];

export const basics = [
  { title: "Your data stays with you", text: "Kaarya runs on one computer on your own network. Nothing is kept in the cloud." },
  { title: "The internet can go down", text: "Daily work carries on, because Kaarya doesn’t need a connection to run." },
  { title: "Phones and PCs both work", text: "People open it in a browser, after a quick one-time setup on each device." },
  { title: "Backed up every day", text: "Backups are made and checked daily, and moving to a new computer is built in." },
];
