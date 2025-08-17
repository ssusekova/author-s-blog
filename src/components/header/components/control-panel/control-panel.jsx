import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Icon } from '../../../../components';
import styled from 'styled-components';
import { ROLE } from '../../../../constants';
import {
	selectUserRole,
	selectUserLogin,
	selectUserSession,
} from '../../../../selectors';
import { logout } from '../../../../actions';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
	align-items: center;
`;

const UserName = styled.div`
	font-size: 18px;
	font-weight: bold;
`;

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);

	return (
		<div className={className}>
			<RightAligned>
				{roleId === ROLE.GUEST ? (
					<Button width="100px" height="32px" to="/login">
						<Link to="/login">Войти</Link>
					</Button>
				) : (
					<>
						<UserName>{login}</UserName>
						<Link>
							<Icon
								faName="fa-sign-out"
								margin="0 0 0 10px"
								onClick={() => dispatch(logout(session))}
							/>
						</Link>
					</>
				)}
			</RightAligned>
			<RightAligned>
				<Link onClick={() => navigate(-1)}>
					<Icon faName="fa-backward" margin="10px 0 0 0" />
				</Link>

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
