import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useColorScheme } from '@mui/material/styles';
import { useDarkMode } from '../store.tsx';
import { Box } from '@mui/material';

export default function ToggleDarkMode() {
  const { mode, setMode } = useColorScheme();
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const toggleDarkMode = useDarkMode(state => state.toggleDarkMode);

  if (darkMode) {
    setMode('dark');
  } else {
    setMode('light');
  }
  const radioColor = darkMode ? '#1c1917' : '#f0f9ff';
  return (
    <Box
      className={`p-1.5`}
      sx={{
        display: 'grid',
        width: '100%',
        alignItems: 'center',
        borderRadius: 1,
      }}
    >
      <div className={`text-xl select-none`}>Theme</div>
      <FormControl>
        <RadioGroup
          aria-labelledby="demo-theme-toggle"
          name="theme-toggle"
          row
          value={mode}
          onChange={event => {
            setMode(event.target.value as 'light' | 'dark');
            toggleDarkMode(mode === 'dark');
          }}
        >
          <FormControlLabel
            value="light"
            checked={darkMode == false}
            control={
              <Radio
                sx={{
                  color: radioColor,
                  '&.Mui-checked': {
                    color: radioColor,
                  },
                }}
              />
            }
            label="Light"
          />
          <FormControlLabel
            value="dark"
            checked={darkMode == true}
            control={
              <Radio
                sx={{
                  color: radioColor,
                  '&.Mui-checked': {
                    color: radioColor,
                  },
                }}
              />
            }
            label="Dark"
          />
        </RadioGroup>
      </FormControl>
    </Box>
  );
}
