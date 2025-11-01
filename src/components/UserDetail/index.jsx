import React, { useEffect, useMemo } from "react";
import { Card, CardContent, Typography, Button, Stack } from "@mui/material";
import { Link, useParams } from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";

/**
 * UserDetail shows a user's profile info and a link to their photos.
 */
function UserDetail({ setTopBarTitle }) {
  const { userId } = useParams();
  const user = useMemo(() => models.userModel(userId), [userId]);

  useEffect(() => {
    if (user) {
      setTopBarTitle && setTopBarTitle(`${user.first_name} ${user.last_name}`);
    }
  }, [user, setTopBarTitle]);

  if (!user) {
    return <Typography>User not found.</Typography>;
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h5" gutterBottom>
          {user.first_name} {user.last_name}
        </Typography>
        <Stack spacing={0.5} sx={{ mb: 2 }}>
          <Typography variant="body1"><b>Location:</b> {user.location}</Typography>
          <Typography variant="body1"><b>Occupation:</b> {user.occupation}</Typography>
          <Typography variant="body1"><b>Description:</b> {user.description}</Typography>
        </Stack>
        <Button variant="contained" component={Link} to={`/photos/${user._id}`}>
          View Photos
        </Button>
      </CardContent>
    </Card>
  );
}

export default UserDetail;
