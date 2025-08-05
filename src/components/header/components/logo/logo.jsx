import { Link } from 'react-router-dom';
import { Icon } from '../../../../components';
import styled from 'styled-components';

const LargeText = styled.div`
	font-size: 48px;
	font-weight: 600;
	line-height: 48px;
	margin-top: 17px;
`;

const SmallText = styled.div`
	font-size: 18px;
	font-weght: bold;
`;

const LogoContainer = ({ className }) => (
	<Link className={className} to="/">
		<Icon faName="fa-code" size="70px" margin="10px" />
		<div>
			<LargeText> Блог </LargeText>
			<SmallText> веб-разработчика </SmallText>
		</div>
	</Link>
);
export const Logo = styled(LogoContainer)`
	display: flex;
	margin-top: -10px;
`;
