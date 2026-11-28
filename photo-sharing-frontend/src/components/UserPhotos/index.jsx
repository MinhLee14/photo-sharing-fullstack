import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import "./styles.css";
import fetchModel, { SERVER_BASE_URL } from "../../lib/fetchModelData";

function formatDateTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Ngày giờ không hợp lệ: ${value}`);
  }
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function UserPhotos() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    Promise.all([
      fetchModel(`/user/${encodeURIComponent(userId)}`),
      fetchModel(`/photosOfUser/${encodeURIComponent(userId)}`),
    ])
      .then(([userData, photoData]) => {
        if (!cancelled) {
          setUser(userData);
          setPhotos(photoData);
          setError("");
        }
      })
      .catch((requestError) => {
        if (!cancelled) {
          setUser(null);
          setPhotos([]);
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
    return <Typography role="status">Đang tải ảnh...</Typography>;
  }

  if (error || !user) {
    return (
      <Typography role="alert" color="error">
        Không thể tải ảnh người dùng: {error || "Không tìm thấy người dùng."}
      </Typography>
    );
  }

  return (
    <Stack className="user-photos" spacing={2}>
      <Typography variant="h4" component="h1">
        Ảnh của {user.first_name} {user.last_name}
      </Typography>
      {photos.length === 0 ? (
        <Typography>Người dùng này chưa có ảnh.</Typography>
      ) : (
        photos.map((photo) => (
          <Card key={photo._id} variant="outlined">
            <CardMedia
              component="img"
              image={`${SERVER_BASE_URL}/images/${encodeURIComponent(
                photo.file_name,
              )}`}
              alt={`Ảnh ${photo.file_name}`}
              className="user-photo-image"
            />
            <CardContent>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Đăng lúc: {formatDateTime(photo.date_time)}
              </Typography>

              <Typography variant="h6" component="h2" sx={{ mt: 2 }}>
                Bình luận
              </Typography>
              {photo.comments?.length ? (
                <Stack divider={<Divider flexItem />} spacing={1}>
                  {photo.comments.map((comment) => {
                    const authorName = comment.user
                      ? [
                          comment.user.first_name,
                          comment.user.last_name,
                        ]
                          .filter(Boolean)
                          .join(" ")
                      : "";

                    return (
                      <div key={comment._id} className="photo-comment">
                        <Typography variant="body2" color="text.secondary">
                          {formatDateTime(comment.date_time)}
                        </Typography>
                        <Typography>
                          {authorName ? (
                            <Link to={`/users/${comment.user._id}`}>
                              {authorName}
                            </Link>
                          ) : (
                            "Người dùng không tồn tại"
                          )}
                          {": "}
                          {comment.comment}
                        </Typography>
                      </div>
                    );
                  })}
                </Stack>
              ) : (
                <Typography variant="body2">
                  Chưa có bình luận cho ảnh này.
                </Typography>
              )}
            </CardContent>
          </Card>
        ))
      )}
    </Stack>
  );
}

export default UserPhotos;
