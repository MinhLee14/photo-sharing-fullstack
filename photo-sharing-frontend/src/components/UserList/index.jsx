import React from "react";
import {
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetchModel("/user/list")
      .then((data) => {
        if (!cancelled) {
          setUsers(data);
          setError("");
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="user-list">
      <Typography variant="h6" component="h2" gutterBottom>
        Danh sách người dùng
      </Typography>
      {loading ? (
        <Typography role="status">Đang tải danh sách người dùng...</Typography>
      ) : error ? (
        <Typography role="alert" color="error">
          Không thể tải danh sách người dùng: {error}
        </Typography>
      ) : (
        <List component="nav" aria-label="Danh sách người dùng" disablePadding>
          {users.map((user) => (
            <React.Fragment key={user._id}>
              <ListItemButton
                component={Link}
                to={`/users/${user._id}`}
                className="user-list-link"
              >
                <ListItemText
                  primary={`${user.first_name} ${user.last_name}`}
                  secondary={user.location}
                />
              </ListItemButton>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      )}
    </div>
  );
}

export default UserList;
