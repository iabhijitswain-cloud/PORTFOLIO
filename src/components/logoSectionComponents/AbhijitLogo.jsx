import BaseIcon from "../iconComponents/BaseIcon";

const DipramLogo = (props) => (
  <BaseIcon viewBox="0 0 603 159" {...props}>
    <path d="M89.2451 22.4658V121.786L120.544 105.65L98.0674 72.6807L129.994 100.778V119.517L107.727 141.101L107.726 141.093L89.2451 159L60.6172 136.534V46.1191L11.9893 80.3467L53.3662 130.867L0 88.7812V65.7041L60.6172 0L89.2451 22.4658Z" />
    <text
      x="165"
      y="110"
      fill={props.fill || "currentColor"}
      style={{
        fontFamily: '"Euclid Circular B", sans-serif',
        fontWeight: 'bold',
        fontSize: '72px',
        letterSpacing: '0.07em'
      }}
    >
      ABHIJIT
    </text>
  </BaseIcon>
);

export default DipramLogo;
