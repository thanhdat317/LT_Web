import React, { useEffect, useMemo } from "react";
import { Card, CardContent, Typography, Divider, Stack } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";

/** Helper to format date nicely */
function fmt(dt) {
  try {
    return new Date(dt).toLocaleString();
  } catch (e) {
    return dt;
  }
}

/** Resolve image path under src/images dynamically */
function imageUrl(fileName) {
  try {
    // webpack will bundle when using require with a relative path literal prefix
    return require(`../../images/${fileName}`);
  } catch (e) {
    return "";
  }
}

function UserPhotos({ setTopBarTitle }) {
  const { userId } = useParams();
  const photos = useMemo(() => models.photoOfUserModel(userId) || [], [userId]);
  const user = useMemo(() => models.userModel(userId), [userId]);

  useEffect(() => {
    if (user) {
      setTopBarTitle && setTopBarTitle(`Photos of ${user.first_name} ${user.last_name}`);
    }
  }, [user, setTopBarTitle]);

  if (!user) {
    return <Typography>User not found.</Typography>;
  }

  if (!photos.length) {
    return <Typography>No photos.</Typography>;
  }

  return (
    <Stack spacing={2}>
      {photos.map((p) => (
        <Card key={p._id} variant="outlined">
          <CardContent>
            <img
              src={imageUrl(p.file_name)}
              alt={p.file_name}
              style={{ maxWidth: "100%", borderRadius: 8, display: "block", marginBottom: 8 }}
            />
            <Typography variant="caption" display="block" sx={{ mb: 1 }}>
              Added: {fmt(p.date_time)}
            </Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle1" gutterBottom>Comments</Typography>
            <Stack spacing={1}>
              {(p.comments || []).map((c) => (
                <div key={c._id}>
                  <Typography variant="body2" sx={{ mb: 0.25 }}>
                    <b>
                      <Link to={`/users/${c.user._id}`} style={{ textDecoration: "none" }}>
                        {c.user.first_name} {c.user.last_name}
                      </Link>
                    </b>{" "}
                    on {fmt(c.date_time)}
                  </Typography>
                  <Typography variant="body1">{c.comment}</Typography>
                  <Divider sx={{ mt: 1 }} />
                </div>
              ))}
              {(!p.comments || !p.comments.length) && (
                <Typography variant="body2" color="text.secondary">No comments.</Typography>
              )}
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}

export default UserPhotos;
