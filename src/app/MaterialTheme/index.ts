import { createTheme } from '@mui/material/styles';
import { common } from '@mui/material/colors';
import shadow from './shadow';
import typography from './typography';

/**
 * LIGHT THEME (DEFAULT)
 */
const light = {
	palette: {
		type: 'light',
		background: {
			default: '#ffffff',
			paper: common.white,
		},
		primary: {
			contrastText: '#ffffff',
			main: '#1E4D3B',
		},
		secondary: {
			contrastText: '#1E4D3B',
			main: '#E6F0E4',
		},
		text: {
			primary: '#16372B',
			secondary: '#4B6358',
			dark: common.black,
		},
	},
	components: {
		MuiContainer: {
			styleOverrides: {
				root: {
					height: '100%',
				},
			},
		},
		MuiButton: {
			defaultProps: { disableElevation: true },
			styleOverrides: {
				root: { textTransform: 'none', borderRadius: 999, fontWeight: 600 },
			},
		},
		MuiTab: {
			styleOverrides: { root: { textTransform: 'none', fontWeight: 600, fontSize: 16 } },
		},
		MuiCssBaseline: {
			styleOverrides: {
				html: { height: '100%' },
				body: { background: '#ffffff', height: '100%', minHeight: '100%' },
			},
		},
	},
	shadow,
	typography: { ...typography, fontFamily: "'Figtree Variable', sans-serif" },
};

// A custom theme for this app
let theme = createTheme(light);
theme = createTheme(theme, {
	components: {
		MuiContainer: {
			styleOverrides: {
				maxWidthLg: {
					[theme.breakpoints.up('lg')]: {
						maxWidth: '1300px',
					},
				},
			},
		},
	},
});

export default theme;
