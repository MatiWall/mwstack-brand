import * as React from "react";
import { useTheme } from "@mui/material/styles";
import { Box, Card, CardContent, Grid, Typography } from "@mui/material";

const Stats = ({
    title,
    value,
    change,
    icon

}: {title: string; value: string; change: string; icon: React.ReactNode}) => {

    const theme = useTheme();
    const gradient = theme.palette.primary.gradient;
  return (
          <Card
            sx={{
              borderRadius: 4,
              color: "#fff",
              background: gradient,
              boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
            }}
          >
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Box
                  sx={{
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "50%",
                    p: 1.5,
                    display: "flex",
                  }}
                >
                  {icon}
                </Box>

                <Box>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    {title}
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {value}
                  </Typography>
                </Box>
              </Box>

              <Typography
                variant="body2"
                sx={{ mt: 2, opacity: 0.85 }}
              >
                {change} today
              </Typography>
            </CardContent>
          </Card>
  );
}

export default Stats;