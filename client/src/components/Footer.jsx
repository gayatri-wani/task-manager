const links = [
  ['⌘ GitHub', 'https://github.com/gayatri-wani'],
  ['in LinkedIn', 'https://www.linkedin.com/in/gayatri-p-wani/'],
  ['✉ Email', 'gayu123wani@gmail.com']
];

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>✦ TaskPilot</strong>
        <p>Plan clearly. Finish calmly.</p>
      </div>
      <nav>
        {links.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
        ))}
      </nav>
      <p>© {new Date().getFullYear()} TaskPilot. All rights reserved.</p>
    </footer>
  );
}