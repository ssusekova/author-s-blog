import styled from 'styled-components';

const IconContainer = ({ className, faName, ...props }) => (
	<div className={className} {...props}>
		<i className={`fa ${faName}`} aria-hidden="true"></i>
	</div>
);

export const Icon = styled(IconContainer)`
	font-size: ${({ size = '20px' }) => size};
	margin: ${({ margin = '0' }) => margin};
	color: ${({ disabled }) => (disabled ? '#ccc' : '#000')};

	&:hover {
		cursor: pointer;
	}
`;
