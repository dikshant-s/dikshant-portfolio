import 'server-only';
type Repo = {id:number;name:string;html_url:string;description:string|null;language:string|null;stargazers_count:number;forks_count:number;pushed_at:string;fork:boolean};
export async function getGithubRepos():Promise<Repo[]> {
 try {
  const response = await fetch('https://api.github.com/users/dikshant-s/repos?per_page=100&sort=updated',{
   headers:{Accept:'application/vnd.github+json',...(process.env.GITHUB_TOKEN?{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`}:{})},next:{revalidate:3600}});
  if(!response.ok) return [];
  const repos:Repo[]=await response.json();
  return repos.filter(r=>!r.fork).slice(0,6);
 } catch { return []; }
}
// GitHub REST does not expose profile-pinned repositories; these are recent public repos, not claimed pins.
