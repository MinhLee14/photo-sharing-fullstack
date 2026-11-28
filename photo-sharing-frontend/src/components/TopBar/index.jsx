import React from "react";
import { AppBar, Box, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function TopBar() {
  const { pathname } = useLocation();
  const routeMatch = /^\/(users|photos)\/([^/]+)$/.exec(pathname);
  const userId = routeMatch?.[2];
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  let context = "Photo Sharing";

  useEffect(() => {
    let cancelled = false;
    if (!userId) {
      setUser(null);
      setError("");
      return () => {
        cancelled = true;
      };
    }

    setUser(null);
    setError("");
    fetchModel(`/user/${encodeURIComponent(userId)}`)
      .then((data) => {
        if (!cancelled) {
          setUser(data);
          setError("");
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setUser(null);
          setError(requestError.message);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (user && routeMatch[1] === "users") {
    context = `${user.first_name} ${user.last_name}`;
  } else if (user && routeMatch[1] === "photos") {
    context = `Photos of ${user.first_name} ${user.last_name}`;
  } else if (routeMatch && error) {
    context = `Không thể tải người dùng: ${error}`;
  } else if (routeMatch) {
    context = "Đang tải thông tin người dùng...";
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h6" color="inherit" component="div">
          Lê Quang Minh - B23DCAT194
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <Typography variant="subtitle1" color="inherit" component="div">
          {context}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
