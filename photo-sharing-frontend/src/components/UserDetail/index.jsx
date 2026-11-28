import React from "react";
import { Button, Card, CardContent, Stack, Typography } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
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
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (loading) {
    return <Typography role="status">Đang tải thông tin người dùng...</Typography>;
  }

  if (error) {
    return (
      <Typography role="alert" color="error">
        Không thể tải thông tin người dùng: {error}
      </Typography>
    );
  }

  return (
    <Card className="user-detail-card" variant="outlined">
      <CardContent>
        <Typography variant="h4" component="h1" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>
        <Stack spacing={1}>
          <Typography>
            <strong>Địa điểm:</strong> {user.location}
          </Typography>
          <Typography>
            <strong>Nghề nghiệp:</strong> {user.occupation}
          </Typography>
          <Typography>
            <strong>Giới thiệu:</strong> {user.description}
          </Typography>
        </Stack>
        <Button
          component={Link}
          to={`/photos/${userId}`}
          variant="contained"
          sx={{ mt: 3 }}
        >
          Xem ảnh
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
