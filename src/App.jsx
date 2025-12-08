import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { AppBar, Avatar, Box, Button, TextField, Toolbar, Typography } from '@mui/material'
import SlowMotionVideoIcon from '@mui/icons-material/SlowMotionVideo';
import MenuIcon from '@mui/icons-material/Menu';
import SideBar from './SideBar';
import VideoList from './VideoList'



function App() {
  const [selectVideo, setSelectVideo] = useState(null);

  const handleSelectVideo = (video) => {
    console.log("video", video)
    setSelectVideo(video)
  }
  console.log("selectVideo", selectVideo)
  return (
    <>

      <Box sx={{ display: "flex", backgroundColor: "#0f0f0f" }}>
        <AppBar position="fixed" sx={{ bgcolor: "#0f0f0f" }}>
          <Toolbar>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <MenuIcon />

                <Box sx={{ display: "flex", alignItems: "center", ml: "28px" }}>
                  <SlowMotionVideoIcon />
                  <Typography variant='h6' sx={{ ml: 1 }}>Media Manager</Typography>
                </Box>
              </Box>
            

            <Box>
              <TextField variant='outlined' fullWidth sx={{ width: 500, color: "grey", border: "1px solid gray", borderRadius: 10 }} />
            </Box>
            <Box>
              <Avatar>H</Avatar>
            </Box>
             </Box>


          </Toolbar>
        </AppBar>

        {/* sidebar */}
        <SideBar />


        {/* video player */}
        <Box sx={{ marginLeft: "250px" }}>
          {selectVideo ? (
            <>
              <Box sx={{ height: "500px", width: "100%", border: "1px solid", mt: "60px" }}>
                <Button onClick={() => setSelectVideo(null)}>Back</Button>
                <Box sx={{ p: 2 }}>
                  {/* <img src={selectVideo.thumbnail} alt="" style={{ height: "450px", width: "100%" }} /> */}
                  <iframe
                    src={`https://www.youtube.com/embed/${selectVideo.youtubeId}`}
                    title={selectVideo.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "80%",
                      height: "400px",
                      border: "none",
                      marginTop:"100px",
                      padding:"100px",
                      marginLeft:"200px"
                    }}
                    allow="accelerometer; autoplay; clipboard-write, encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <Typography variant='h5' sx={{ color: "white", mt: 2 }}>{selectVideo.title}</Typography>
                  <Typography>{selectVideo.views} . {selectVideo.uploaded}</Typography>
                </Box>
              </Box>
              <VideoList handleSelectVideo={handleSelectVideo} />
            </>
          ) : (
            <VideoList handleSelectVideo={handleSelectVideo} />
          )}
        </Box>

      </Box>

    </>
  )
}

export default App
