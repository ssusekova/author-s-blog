import styled from 'styled-components';

const IconContainer = ({ className, faName }) => (
	<div className={className}>
		<i className={`fa ${faName}`} aria-hidden="true"></i>
	</div>
);

export const Icon = styled(IconContainer)`
	font-size: ${({ size = '20px' }) => size};
	margin: ${({ margin = '0' }) => margin};
`;
