import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../../../../components';
import { Button } from './button';
import styled from 'styled-components';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
`;

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate();

	return (
		<div className={className}>
			<RightAligned>
				<Button width="100px" height="32px" to="/login">
					Войти
				</Button>
			</RightAligned>
			<RightAligned>
				<div onClick={() => navigate(-1)}>
					<Icon faName="fa-backward" margin="10px 0 0 0" />
				</div>

				<Link to="/post">
					<Icon faName="fa-file-text-o" margin="10px 0 0 10px" />
				</Link>
				<Link to="/users">
					<Icon faName="fa-users" margin="10px 0 0 10px" />
				</Link>
			</RightAligned>
		</div>
	);
};
export const ControlPanel = styled(ControlPanelContainer)``;
