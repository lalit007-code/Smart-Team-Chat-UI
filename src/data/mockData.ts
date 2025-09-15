import { Chat, Message, ChatThread } from "../types/chat";

export const mockChats: Chat[] = [
  {
    id: "1",
    name: "Project Alpha Team",
    lastMessage: "Great work on the presentation!",
    timestamp: "2 min ago",
    unreadCount: 3,
    avatar:
      "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "2",
    name: "Marketing Strategy",
    lastMessage: "Let's schedule the campaign review",
    timestamp: "15 min ago",
    unreadCount: 0,
    avatar:
      "https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "3",
    name: "Sarah Johnson",
    lastMessage: "Thanks for the quick feedback!",
    timestamp: "1 hour ago",
    unreadCount: 1,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "4",
    name: "Design Review",
    lastMessage: "The new mockups look fantastic",
    timestamp: "3 hours ago",
    unreadCount: 0,
    avatar:
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "5",
    name: "Development Team",
    lastMessage: "Sprint planning for next week",
    timestamp: "1 day ago",
    unreadCount: 5,
    avatar:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "6",
    name: "Client Relations",
    lastMessage: "Meeting scheduled for Thursday",
    timestamp: "2 days ago",
    unreadCount: 0,
    avatar:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "7",
    name: "Alex Rodriguez",
    lastMessage: "Can we discuss the budget allocation?",
    timestamp: "3 days ago",
    unreadCount: 2,
    avatar:
      "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "8",
    name: "Product Launch",
    lastMessage: "Final preparations are underway",
    timestamp: "1 week ago",
    unreadCount: 0,
    avatar:
      "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const projectAlphaMessages: Message[] = [
  {
    id: "1-1",
    sender: "Sarah Johnson",
    content:
      "Hey team! I just finished reviewing the latest designs and they look amazing. The new color scheme really brings everything together.",
    timestamp: "10:30 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "1-2",
    sender: "You",
    content:
      "Thanks Sarah! I'm glad you like the direction we're heading. The user feedback has been really positive too.",
    timestamp: "10:32 AM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "1-3",
    sender: "Mike Chen",
    content:
      "Agreed! The accessibility improvements we made last week are already showing great results in our analytics.",
    timestamp: "10:35 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "1-4",
    sender: "Sarah Johnson",
    content:
      "That's fantastic to hear! Should we schedule a demo session with the stakeholders next week?",
    timestamp: "10:37 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "1-5",
    sender: "You",
    content:
      "Absolutely! I think Tuesday or Wednesday would work best. Let me check everyone's calendar and send out invites.",
    timestamp: "10:40 AM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "1-6",
    sender: "Mike Chen",
    content:
      "Great work on the presentation! The client is going to love this.",
    timestamp: "10:42 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const marketingMessages: Message[] = [
  {
    id: "2-1",
    sender: "Emma Wilson",
    content:
      "The Q4 campaign metrics are looking really strong. We've exceeded our engagement targets by 25%.",
    timestamp: "9:15 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "2-2",
    sender: "You",
    content:
      "That's incredible news! What do you think contributed most to this success?",
    timestamp: "9:18 AM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "2-3",
    sender: "David Park",
    content:
      "I think the personalized email sequences really made the difference. The open rates were through the roof.",
    timestamp: "9:20 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/2379006/pexels-photo-2379006.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "2-4",
    sender: "Emma Wilson",
    content:
      "Let's schedule the campaign review for next week to dive deeper into the data.",
    timestamp: "9:25 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const sarahMessages: Message[] = [
  {
    id: "3-1",
    sender: "Sarah Johnson",
    content:
      "Hi! I wanted to follow up on the design feedback you provided yesterday. Your insights were really valuable.",
    timestamp: "2:30 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "3-2",
    sender: "You",
    content:
      "I'm glad it was helpful! I think the user flow improvements will make a big difference.",
    timestamp: "2:35 PM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "3-3",
    sender: "Sarah Johnson",
    content:
      "Absolutely! I've already started implementing the changes. Should have the updated mockups ready by tomorrow.",
    timestamp: "2:38 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "3-4",
    sender: "Sarah Johnson",
    content: "Thanks for the quick feedback!",
    timestamp: "2:40 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const designMessages: Message[] = [
  {
    id: "4-1",
    sender: "Lisa Chang",
    content:
      "I've uploaded the latest design iterations to Figma. The color palette refinements look much more cohesive now.",
    timestamp: "11:00 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "4-2",
    sender: "Tom Bradley",
    content:
      "The typography hierarchy is perfect now. Much easier to scan and read.",
    timestamp: "11:05 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/2379007/pexels-photo-2379007.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "4-3",
    sender: "You",
    content:
      "The new mockups look fantastic! The user journey feels much more intuitive now.",
    timestamp: "11:10 AM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "4-4",
    sender: "Lisa Chang",
    content:
      "Thanks! I think we're ready for the stakeholder presentation on Friday.",
    timestamp: "11:15 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const devMessages: Message[] = [
  {
    id: "5-1",
    sender: "Jake Morrison",
    content:
      "The API integration is complete and all tests are passing. Ready for the next sprint!",
    timestamp: "3:00 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "5-2",
    sender: "Maria Santos",
    content:
      "Great work! The performance improvements are showing a 40% reduction in load times.",
    timestamp: "3:05 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184466/pexels-photo-3184466.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "5-3",
    sender: "You",
    content:
      "Excellent progress everyone! What are our priorities for the upcoming sprint?",
    timestamp: "3:10 PM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "5-4",
    sender: "Jake Morrison",
    content:
      "Sprint planning for next week - we should focus on the mobile responsiveness and accessibility features.",
    timestamp: "3:15 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const clientMessages: Message[] = [
  {
    id: "6-1",
    sender: "Rachel Green",
    content:
      "The client loved the initial proposal! They want to move forward with the full project scope.",
    timestamp: "1:00 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "6-2",
    sender: "You",
    content:
      "That's fantastic news! When do they want to start the implementation phase?",
    timestamp: "1:05 PM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "6-3",
    sender: "Rachel Green",
    content:
      "They're hoping to kick off next month. Meeting scheduled for Thursday to discuss timeline and deliverables.",
    timestamp: "1:10 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

// Messages for Alex Rodriguez (Chat ID: 7)
const alexMessages: Message[] = [
  {
    id: "7-1",
    sender: "Alex Rodriguez",
    content:
      "Hi! I've been reviewing the project budget and have some questions about the resource allocation.",
    timestamp: "4:00 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "7-2",
    sender: "You",
    content:
      "Sure! I'd be happy to walk through the budget breakdown with you.",
    timestamp: "4:05 PM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "7-3",
    sender: "Alex Rodriguez",
    content:
      "Can we discuss the budget allocation? I think we might need to reallocate some funds for the marketing push.",
    timestamp: "4:10 PM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

const launchMessages: Message[] = [
  {
    id: "8-1",
    sender: "Jennifer Kim",
    content:
      "The product launch timeline is on track! All departments have confirmed their readiness.",
    timestamp: "10:00 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "8-2",
    sender: "Mark Thompson",
    content:
      "Marketing materials are finalized and the PR campaign is ready to go live.",
    timestamp: "10:05 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184358/pexels-photo-3184358.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "8-3",
    sender: "You",
    content:
      "Excellent work everyone! This is going to be our biggest launch yet.",
    timestamp: "10:10 AM",
    isOwn: true,
    avatar:
      "https://images.pexels.com/photos/1542085/pexels-photo-1542085.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
  {
    id: "8-4",
    sender: "Jennifer Kim",
    content:
      "Final preparations are underway. Launch day is going to be amazing!",
    timestamp: "10:15 AM",
    isOwn: false,
    avatar:
      "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=150",
  },
];

export const mockChatThreads: { [key: string]: ChatThread } = {
  "1": {
    id: "1",
    name: "Project Alpha Team",
    messages: projectAlphaMessages,
    participants: ["Sarah Johnson", "Mike Chen", "You"],
  },
  "2": {
    id: "2",
    name: "Marketing Strategy",
    messages: marketingMessages,
    participants: ["Emma Wilson", "David Park", "You"],
  },
  "3": {
    id: "3",
    name: "Sarah Johnson",
    messages: sarahMessages,
    participants: ["Sarah Johnson", "You"],
  },
  "4": {
    id: "4",
    name: "Design Review",
    messages: designMessages,
    participants: ["Lisa Chang", "Tom Bradley", "You"],
  },
  "5": {
    id: "5",
    name: "Development Team",
    messages: devMessages,
    participants: ["Jake Morrison", "Maria Santos", "You"],
  },
  "6": {
    id: "6",
    name: "Client Relations",
    messages: clientMessages,
    participants: ["Rachel Green", "You"],
  },
  "7": {
    id: "7",
    name: "Alex Rodriguez",
    messages: alexMessages,
    participants: ["Alex Rodriguez", "You"],
  },
  "8": {
    id: "8",
    name: "Product Launch",
    messages: launchMessages,
    participants: ["Jennifer Kim", "Mark Thompson", "You"],
  },
};

export const mockChatThread = mockChatThreads["1"];

export const mockMessages = projectAlphaMessages;
