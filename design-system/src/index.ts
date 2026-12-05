// Primitives
export { cn } from "./cn";
export { Button, type ButtonProps } from "./components/Button";
export { Container, Section, Label } from "./components/Layout";
export { Heading, Text, TextLink } from "./components/Typography";
export { StatusDot } from "./components/StatusDot";
export { SiteHeader, SiteFooter, type NavLink } from "./components/SiteChrome";

// Post components (usable in MDX posts and case studies)
export * from "./post";

// Page blocks (what content files compose pages from)
export { Intro, type IntroProps } from "./blocks/Intro";
export { Projects, type ProjectsProps, type Project } from "./blocks/Projects";
export { GalleryBlock, type GalleryImage } from "./blocks/GalleryBlock";
export { List, type ListItem } from "./blocks/List";
export { PostList, type PostListProps, type PostSummary } from "./blocks/PostList";
export { Experience, type ExperienceProps, type Role } from "./blocks/Experience";
export { Prose, type ProseProps } from "./blocks/Prose";
export { Quote, type QuoteProps } from "./blocks/Quote";
export { Contact, type ContactProps } from "./blocks/Contact";
