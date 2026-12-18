import Link from "next/link";
import type { Metadata } from "next";

export function meta(slug: string, heading: string, description: string, image: string): Metadata {
  const title = heading + " by Joseph Elsayyid";
  const url = "/projects/" + slug;
  return {title,description,alternates:{canonical:url},openGraph:{title,description,url,images:[image]},twitter:{card:"summary_large_image",title,description,images:[image]}};
}

export function Intro({title,children}:{title:string,children:React.ReactNode}){
  return <div className="intro">
  <h1>{title}</h1><p>{children}</p></div>;
}

export function NextProject({slug,title}:{slug:string,title:string}){
  return <div className="next"><Link className="back" href="/#engineering">All work</Link><Link href={"/projects/"+slug}>Explore {title}</Link></div>;
}
