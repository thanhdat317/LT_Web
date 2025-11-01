import React, { useEffect } from "react";
import { Divider, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import "./styles.css";
import models from "../../modelData/models";

/**
 * UserList shows all users and links to /users/:userId
 */
function UserList({ setTopBarTitle }) {
  const users = models.userListModel();
  const location = useLocation();

  useEffect(() => {
    setTopBarTitle && setTopBarTitle("Users");
  }, [setTopBarTitle, location.pathname]);

  return (
    <div>
      <Typography variant="h6" sx={{ mb: 1 }}>Users</Typography>
      <Divider />
      <List>
        {users.map((u) => (
          <ListItemButton key={u._id} component={Link} to={`/users/${u._id}`}>
            <ListItemText primary={`${u.first_name} ${u.last_name}`} />
          </ListItemButton>
        ))}
      </List>
    </div>
  );
}

export default UserList;
