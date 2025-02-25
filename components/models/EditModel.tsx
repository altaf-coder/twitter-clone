import usercurrentUser from "@/hooks/useCurrentUser";
import useEditModel from "@/hooks/useEditModel";
import useUser from "@/hooks/useUser";
import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import Model from "../Model";
import Input from "../Input";
import ImageUpload from "../imageUpload";

const EditModel = () => {
  const { data: currentUser } = usercurrentUser();
  const { mutate: mutatefetchedUser } = useUser(currentUser?.id);
  const editModel = useEditModel();
  const [name, setName] = useState("");
  const [username, setuserName] = useState("");
  const [profileImage, setprofileImage] = useState("");
  const [coverImage, setcoverImage] = useState("");
  const [bio, setBio] = useState("");
  useEffect(() => {
    if (currentUser) {
      setName(currentUser?.name);
      setuserName(currentUser?.username);
      setprofileImage(currentUser?.profileImage);
      setcoverImage(currentUser?.coverImage);
      setBio(currentUser?.bio);
    }
  }, [
    setName,
    setuserName,
    setprofileImage,
    setcoverImage,
    setBio,
    currentUser,
  ]);
  const [isLoading, setisLoading] = useState(false);
  const onSubmit = useCallback(async () => {
    try {
      setisLoading(true);
      await axios.patch("/api/edit", {
        name,
        username,
        profileImage,
        coverImage,
        bio,
      });
      await mutatefetchedUser();
      toast.success("Updated");
      editModel.oonClose();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setisLoading(false);
    }
  }, [
    name,
    username,
    profileImage,
    coverImage,
    bio,
    mutatefetchedUser,
    editModel,
  ]);
  const bodyContent = (
    <div className="flex flex-col gap-4">
      <ImageUpload
        value={profileImage}
        onChange={(image) => setprofileImage(image)}
        disabled={isLoading}
        label="Upload profile Image"
      />
      <ImageUpload
        value={coverImage}
        onChange={(image) => setcoverImage(image)}
        disabled={isLoading}
        label="Upload cover Image"
      />
      <Input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
        value={name || ""}
        disabled={isLoading}
      />
      <Input
        placeholder="UserName"
        onChange={(e) => setuserName(e.target.value)}
        value={username || ""}
        disabled={isLoading}
      />
      <Input
        placeholder="Bio"
        onChange={(e) => setBio(e.target.value)}
        value={bio || ""}
        disabled={isLoading}
      />
    </div>
  );
  return (
    <Model
      disabled={isLoading}
      isOpen={editModel.iisOpen}
      onClose={editModel.oonClose}
      actionLabel="Save"
      title="Edit Your Profile"
      onSubmit={onSubmit}
      body={bodyContent}
    />
  );
};

export default EditModel;
