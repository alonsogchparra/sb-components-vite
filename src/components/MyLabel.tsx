import './MyLabel.css';

interface Props {
  /**
   *  Text to display
   */
  label: string;
  /**
   *  Label size
   */
  size?: 'normal' | 'h1' | 'h2' | 'h3';

  /**
   *  allCaps   */
  allCaps?: boolean;

  /**
   *  color
   */
  color?: 'text-primary' | 'text-secondary' | 'text-tertiary';

  /**
   *  fontColor
   */
  fontColor?: string;
}

export const MyLabel = ({
  label,
  size = 'normal',
  color,
  fontColor,
  allCaps = false,
}: Props) => {
  return (
    <span className={`label ${size} ${color}`} style={{ color: fontColor }}>
      {allCaps ? label.toUpperCase() : label}
    </span>
  );
};
