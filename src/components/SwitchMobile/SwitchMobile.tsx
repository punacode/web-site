'use client'
import { useTheme } from '@/contexts/themeContext';
import { Switch } from '@mui/material'
import React from 'react'

export default function SwitchMobile() {

      const label = { inputProps: { "aria-label": "Switch demo" } };
      const {theme, toggleTheme} = useTheme();

  return (
    <div id='switch-mobile'>
    <Switch
            {...label}
            checked={theme === 'dark'}
            onChange={toggleTheme}
            sx={{
              width: 45,
              height: 28,
              padding: 0,
              "& .MuiSwitch-switchBase": {
                padding: 0,
                "&.Mui-checked": {
                  transform: "translateX(20px)",
                },
              },
              "& .MuiSwitch-thumb": {
                width: 18,
                height: 18,
                paddingY: 0,
                marginY: 0.4,
                marginLeft: 0.4,
                backgroundColor: theme === 'dark' ? "#233DFF" : "#D2A345",
              },
              "& .MuiSwitch-track": {
                border: 2,
                borderColor: theme === 'dark' ? "#ffffff" : "#000000",
                borderRadius: 20,
                height: 25,
                backgroundColor: theme === 'dark' ? "#1C1F24" : "#ffffff",
                opacity: 1,
              },
            }}
          />
    </div>
  )
}
