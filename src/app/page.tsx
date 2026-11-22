import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProjectCollections } from "@/components/ProjectCollections";
import { Testimonials } from "@/components/Testimonials";
export default function Home() {return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><About/><ProjectCollections/><Testimonials/><Contact/></main></>;}
