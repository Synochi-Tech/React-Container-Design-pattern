interface IContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<IContainerProps> = ({
  children,
  className = "",
}) => {
  return (
    <div className={`mx-auto ${className}`}>{children}</div>
  );
};

export default Container;
