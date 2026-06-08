interface SectionTitleProps {
  title: string;
}

const SectionTitle = ({ title }: SectionTitleProps) => (
  <div className="mb-12 flex items-center justify-center gap-4 md:gap-5 text-center">
    <span className="hidden h-px w-12 bg-chocolate-accent sm:block" />
    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal leading-tight text-foreground">
      {title}
    </h2>
    <span className="hidden h-px w-12 bg-chocolate-accent sm:block" />
  </div>
);

export default SectionTitle;
