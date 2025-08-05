import { Link } from 'react-router-dom';
import styled from 'styled-components';

const ButtonContainer = ({ className, to }) => (
	<Link to={to}>
		<button className={className}></button>
	</Link>
);

export const Button = styled(ButtonContainer)`
	font-size: ${({ size = '18px' }) => size};
	width: ${({ width }) => width};
	height: ${({ height }) => height};
`;
