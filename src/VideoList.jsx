import { Box, Grid } from "@mui/material"
import { videos } from './Videos'

export default function VideoList({ handleSelectVideo }) {
    return (
        <div>
            <Grid container spacing={2} sx={{ padding: 2, marginTop: "80px" }}>
                {videos && videos.map((video) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={video.id}>
                        <Box
                            onClick={() => handleSelectVideo(video)}
                            sx={{ cursor: "pointer" }}
                        >
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                style={{ width: '100%', borderRadius: '8px', height: "200px" }}
                            />
                            <h3 style={{ color: "white" }}>{video.title}</h3>
                            <p style={{ color: "white" }}>{video.channel}</p>
                            <p style={{ color: "white" }}>{video.views} • {video.uploaded}</p>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </div>
    )
}
