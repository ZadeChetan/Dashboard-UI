import * as React from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider"; // Import LocalizationProvider
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"; // Import AdapterDayjs
import { MobileDateTimePicker } from "@mui/x-date-pickers/MobileDateTimePicker"; // Import MobileDateTimePicker
import { TextField } from "@mui/material"; // Import TextField
import dayjs from "dayjs"; // Import dayjs

import DateTimePicker from '../DateAndTime/DateTimePicker'; // Import reusable DateTimePicker component
import SecondDateTimePicker from '../DateAndTime/SecondDateTimePicker'; // Import SecondDateTimePicker
import './Tab2.css'; // Import CSS for styling

export default function CustomDateTimePicker() {
  const [value, setValue] = React.useState(dayjs("2022-04-17T03:30")); // Ensure dayjs is defined

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <div className="date-time-picker-container">
        <h1 className="title">Select Date and Time</h1> {/* Added title for better UI */}

        <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
          <DateTimePicker initialValue={dayjs("2022-04-17T03:30")} format="YYYY-MM-DD HH:mm" /> {/* Render DateTimePicker */}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
          <SecondDateTimePicker initialValue={dayjs("2022-04-17T03:30")} format="YYYY-MM-DD HH:mm" /> {/* Render SecondDateTimePicker */}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
          <MobileDateTimePicker
            value={value}
            onChange={(newValue) => setValue(newValue)}
            renderInput={(params) => (
              <TextField {...params} style={{ width: '300px' }} />
            )}
          />
        </div> {/* Closing the div properly */}
      </div>
    </LocalizationProvider>
  );
}
