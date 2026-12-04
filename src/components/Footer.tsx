interface FooterProps {
  year: number;
  projectName: string;
}

function Footer({ year, projectName }: FooterProps) {
  return (
    <footer className="bg-navy text-white text-center py-4 mt-10 text-sm">
      <p>
        {projectName} &copy; {year}
      </p>
    </footer>
  );
}

export default Footer;