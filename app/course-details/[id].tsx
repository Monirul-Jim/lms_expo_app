// import React, { useEffect, useState, useCallback } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   ActivityIndicator,
//   Alert,
// } from "react-native";
// import YoutubePlayer from "react-native-youtube-iframe";
// import { useLocalSearchParams, useNavigation } from "expo-router";
// import { useGetMyCourseVedioPlaylistQuery } from "@/redux/api/videoApi";
// import axios from "axios";
// import decryptLink from "@/components/decryptLink";

// // ✅ Constants
// const API_KEY = "AIzaSyBZ5EMCEWwIV7h7UVVbinObGvG3cFdLj58";
// const MAX_RESULTS = 50;

// // ✅ Helper to extract playlistId from a YouTube URL
// const extractPlaylistIdFromUrl = (url: string): string | null => {
//   const regex = /(?:list=)([a-zA-Z0-9_-]+)/;
//   const match = url.match(regex);
//   return match ? match[1] : null;
// };

// // ✅ Types
// interface VideoItem {
//   title: string;
//   videoId: string;
// }

// const PlayCourseScreen = () => {
//   const { id } = useLocalSearchParams<{ id: string }>();
//   const navigation = useNavigation();

//   const { data: course, isLoading } = useGetMyCourseVedioPlaylistQuery(id);

//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0);
//   const [loadingVideos, setLoadingVideos] = useState(true);

//   // ✅ Fetch playlist videos when course data is available
//   useEffect(() => {
//     const fetchVideos = async () => {
//       if (!course?.data) return;

//       try {
//         setLoadingVideos(true);
//         let allVideos: VideoItem[] = [];

//         for (const playlist of course.data) {
//           const decryptedLink = decryptLink(playlist.playlist_link);
//           const playlistId = extractPlaylistIdFromUrl(decryptedLink);
//           if (!playlistId) continue;

//           const response = await axios.get(
//             `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${playlistId}&key=${API_KEY}&maxResults=${MAX_RESULTS}`
//           );

//           const playlistVideos = response.data.items.map((item: any) => ({
//             title: item.snippet.title,
//             videoId: item.snippet.resourceId.videoId,
//           }));

//           allVideos = [...allVideos, ...playlistVideos];
//         }

//         setVideos(allVideos);
//         setSelectedVideoIndex(0);
//       } catch (error) {
//         console.error("Error fetching videos:", error);
//         Alert.alert("Error", "Could not load videos.");
//       } finally {
//         setLoadingVideos(false);
//       }
//     };

//     fetchVideos();
//   }, [course]);

//   // ✅ Set screen title
//   useEffect(() => {
//     navigation.setOptions?.({ title: `Course` });
//   }, [id]);

//   const onVideoSelect = useCallback((index: number) => {
//     setSelectedVideoIndex(index);
//   }, []);

//   const handleNext = () => {
//     if (selectedVideoIndex < videos.length - 1) {
//       setSelectedVideoIndex(selectedVideoIndex + 1);
//     }
//   };

//   const handlePrev = () => {
//     if (selectedVideoIndex > 0) {
//       setSelectedVideoIndex(selectedVideoIndex - 1);
//     }
//   };

//   const selectedVideo = videos[selectedVideoIndex];

//   if (isLoading || loadingVideos) {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#007bff" />
//         <Text style={{ marginTop: 8 }}>Loading videos...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       {/* ✅ Video Player */}
//       <View style={styles.playerContainer}>
//         {selectedVideo ? (
//           <YoutubePlayer
//             height={230}
//             width={Dimensions.get("window").width}
//             play={true}
//             videoId={selectedVideo.videoId}
//           />
//         ) : (
//           <Text>No video selected</Text>
//         )}
//       </View>

//       {/* ✅ Video Title */}
//       <Text style={styles.selectedVideoTitle}>
//         🎬 {selectedVideo?.title || "No title"}
//       </Text>

//       {/* ✅ Prev / Next Buttons */}
//       <View style={styles.buttonRow}>
//         <TouchableOpacity
//           onPress={handlePrev}
//           disabled={selectedVideoIndex === 0}
//           style={[
//             styles.navButton,
//             selectedVideoIndex === 0 && styles.disabledButton,
//           ]}
//         >
//           <Text style={styles.navButtonText}>← Prev</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={handleNext}
//           disabled={selectedVideoIndex === videos.length - 1}
//           style={[
//             styles.navButton,
//             selectedVideoIndex === videos.length - 1 && styles.disabledButton,
//           ]}
//         >
//           <Text style={styles.navButtonText}>Next →</Text>
//         </TouchableOpacity>
//       </View>

//       {/* ✅ Playlist */}
//       <FlatList
//         data={videos}
//         keyExtractor={(item, index) => item.videoId + index}
//         renderItem={({ item, index }) => (
//           <TouchableOpacity
//             style={[
//               styles.videoItem,
//               index === selectedVideoIndex && styles.selectedVideoItem,
//             ]}
//             onPress={() => onVideoSelect(index)}
//           >
//             <Text
//               style={[
//                 styles.videoTitle,
//                 index === selectedVideoIndex && styles.highlightedText,
//               ]}
//             >
//               {index + 1}. {item.title}
//             </Text>
//           </TouchableOpacity>
//         )}
//         contentContainerStyle={{ paddingBottom: 20 }}
//         showsVerticalScrollIndicator={false}
//       />
//     </View>
//   );
// };

// export default PlayCourseScreen;
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     paddingBottom: 16,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   playerContainer: {
//     height: 230,
//     backgroundColor: "#000",
//   },
//   selectedVideoTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     padding: 10,
//     color: "#222",
//   },
//   buttonRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     marginBottom: 10,
//   },
//   navButton: {
//     backgroundColor: "#007bff",
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     borderRadius: 6,
//   },
//   disabledButton: {
//     backgroundColor: "#ccc",
//   },
//   navButtonText: {
//     color: "#fff",
//     fontSize: 14,
//     fontWeight: "bold",
//   },
//   videoItem: {
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: "#eee",
//   },
//   selectedVideoItem: {
//     backgroundColor: "#e6f0ff",
//   },
//   videoTitle: {
//     fontSize: 15,
//     color: "#333",
//   },
//   highlightedText: {
//     color: "#0056b3",
//     fontWeight: "bold",
//   },
// });
import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
  Alert,
  Animated,
} from "react-native";
import {
  Text,
  Surface,
  Button,
  ActivityIndicator,
  useTheme,
  Card,
  Chip,
  IconButton,
  ProgressBar,
  FAB,
} from "react-native-paper";
import YoutubePlayer from "react-native-youtube-iframe";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useGetMyCourseVedioPlaylistQuery } from "@/redux/api/videoApi";
import axios from "axios";
import decryptLink from "@/components/decryptLink";

const { width, height } = Dimensions.get('window');

// Constants
const API_KEY = "AIzaSyBZ5EMCEWwIV7h7UVVbinObGvG3cFdLj58";
const MAX_RESULTS = 50;

// Helper to extract playlistId from a YouTube URL
const extractPlaylistIdFromUrl = (url: string): string | null => {
  const regex = /(?:list=)([a-zA-Z0-9_-]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

// Types
interface VideoItem {
  title: string;
  videoId: string;
}

const EnhancedVideoPlayer = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const theme = useTheme();

  const { data: course, isLoading } = useGetMyCourseVedioPlaylistQuery(id);

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number>(0);
  const [loadingVideos, setLoadingVideos] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  // Fetch playlist videos when course data is available
  useEffect(() => {
    const fetchVideos = async () => {
      if (!course?.data) return;

      try {
        setLoadingVideos(true);
        let allVideos: VideoItem[] = [];

        for (const playlist of course.data) {
          const decryptedLink = decryptLink(playlist.playlist_link);
          const playlistId = extractPlaylistIdFromUrl(decryptedLink);
          if (!playlistId) continue;

          const response = await axios.get(
            `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${playlistId}&key=${API_KEY}&maxResults=${MAX_RESULTS}`
          );

          const playlistVideos = response.data.items.map((item: any) => ({
            title: item.snippet.title,
            videoId: item.snippet.resourceId.videoId,
          }));

          allVideos = [...allVideos, ...playlistVideos];
        }

        setVideos(allVideos);
        setSelectedVideoIndex(0);
        
        // Animate progress bar
        Animated.timing(progressAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: false,
        }).start();
        
      } catch (error) {
        console.error("Error fetching videos:", error);
        Alert.alert("Error", "Could not load videos.");
      } finally {
        setLoadingVideos(false);
      }
    };

    fetchVideos();
  }, [course]);

  // Entry animations
  useEffect(() => {
    if (!loadingVideos && videos.length > 0) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 80,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [loadingVideos, videos]);

  // Set screen title
  useEffect(() => {
    navigation.setOptions?.({ title: `Course Videos` });
  }, [id]);

  const onVideoSelect = useCallback((index: number) => {
    setSelectedVideoIndex(index);
    setShowPlaylist(false);
    
    // Animate video change
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleNext = () => {
    if (selectedVideoIndex < videos.length - 1) {
      onVideoSelect(selectedVideoIndex + 1);
    }
  };

  const handlePrev = () => {
    if (selectedVideoIndex > 0) {
      onVideoSelect(selectedVideoIndex - 1);
    }
  };

  const togglePlaylist = () => {
    const toValue = showPlaylist ? height : 0;
    setShowPlaylist(!showPlaylist);
    
    Animated.spring(slideAnim, {
      toValue,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  const selectedVideo = videos[selectedVideoIndex];

  if (isLoading || loadingVideos) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.colors.background }]}>
        <Surface style={styles.loadingSurface} elevation={4}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text variant="bodyLarge" style={{ marginTop: 16, color: theme.colors.onSurface }}>
            Loading videos...
          </Text>
          <ProgressBar 
            progress={progressAnim} 
            color={theme.colors.primary}
            style={styles.progressBar}
          />
        </Surface>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Video Player */}
        <Surface style={styles.playerSurface} elevation={6}>
          {selectedVideo ? (
            <YoutubePlayer
              height={220}
              width={width - 32}
              play={isPlaying}
              videoId={selectedVideo.videoId}
              onChangeState={(state) => {
                setIsPlaying(state === 'playing');
              }}
            />
          ) : (
            <View style={styles.noVideoContainer}>
              <Text variant="bodyLarge" style={{ color: theme.colors.onSurface }}>
                No video selected
              </Text>
            </View>
          )}
        </Surface>

        {/* Video Info */}
        <Card style={[styles.infoCard, { backgroundColor: theme.colors.surface }]} elevation={2}>
          <Card.Content>
            <View style={styles.videoHeader}>
              <Text variant="titleMedium" style={[styles.videoTitle, { color: theme.colors.onSurface }]}>
                🎬 {selectedVideo?.title || "No title"}
              </Text>
              <Chip icon="play-circle" mode="outlined">
                {selectedVideoIndex + 1} of {videos.length}
              </Chip>
            </View>
          </Card.Content>
        </Card>

        {/* Navigation Controls */}
        <Surface style={styles.controlsSurface} elevation={2}>
          <Button
            mode="contained-tonal"
            icon="skip-previous"
            disabled={selectedVideoIndex === 0}
            onPress={handlePrev}
            style={[
              styles.navButton,
              selectedVideoIndex === 0 && styles.disabledButton,
            ]}
          >
            Previous
          </Button>

          <IconButton
            icon={isPlaying ? "pause" : "play"}
            size={32}
            mode="contained"
            iconColor={theme.colors.onPrimary}
            containerColor={theme.colors.primary}
            onPress={() => setIsPlaying(!isPlaying)}
          />

          <Button
            mode="contained-tonal"
            icon="skip-next"
            disabled={selectedVideoIndex === videos.length - 1}
            onPress={handleNext}
            style={[
              styles.navButton,
              selectedVideoIndex === videos.length - 1 && styles.disabledButton,
            ]}
          >
            Next
          </Button>
        </Surface>

        {/* Mini Playlist Preview */}
        <Card style={[styles.playlistPreview, { backgroundColor: theme.colors.surface }]} elevation={1}>
          <Card.Content>
            <View style={styles.playlistHeader}>
              <Text variant="titleSmall" style={{ color: theme.colors.onSurface }}>
                Course Playlist
              </Text>
              <Button
                mode="outlined"
                icon="playlist-play"
                compact
                onPress={togglePlaylist}
              >
                View All
              </Button>
            </View>
            
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {videos.length} videos available
            </Text>
          </Card.Content>
        </Card>
      </Animated.View>

      {/* Floating Action Button */}
      <FAB
        icon="playlist-play"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={togglePlaylist}
        label="Playlist"
      />

      {/* Full Playlist Modal */}
      <Animated.View
        style={[
          styles.playlistModal,
          { backgroundColor: theme.colors.surface },
          {
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Surface style={styles.playlistModalHeader} elevation={1}>
          <Text variant="titleLarge" style={{ color: theme.colors.onSurface }}>
            Course Videos
          </Text>
          <IconButton
            icon="close"
            onPress={togglePlaylist}
            iconColor={theme.colors.onSurface}
          />
        </Surface>

        <FlatList
          data={videos}
          keyExtractor={(item, index) => item.videoId + index}
          renderItem={({ item, index }) => (
            <Card
              style={[
                styles.videoItem,
                index === selectedVideoIndex && styles.selectedVideoItem,
                { backgroundColor: index === selectedVideoIndex ? theme.colors.primaryContainer : theme.colors.surface },
              ]}
              onPress={() => onVideoSelect(index)}
            >
              <Card.Content style={styles.videoItemContent}>
                <View style={styles.videoItemHeader}>
                  <Chip
                    icon="play"
                    mode={index === selectedVideoIndex ? "flat" : "outlined"}
                    compact
                  >
                    {index + 1}
                  </Chip>
                  {index === selectedVideoIndex && (
                    <Chip icon="check" mode="flat" compact>
                      Playing
                    </Chip>
                  )}
                </View>
                <Text
                  variant="bodyMedium"
                  style={[
                    styles.videoItemTitle,
                    { 
                      color: index === selectedVideoIndex 
                        ? theme.colors.onPrimaryContainer 
                        : theme.colors.onSurface 
                    },
                  ]}
                >
                  {item.title}
                </Text>
              </Card.Content>
            </Card>
          )}
          contentContainerStyle={styles.playlistContent}
          showsVerticalScrollIndicator={false}
        />
      </Animated.View>
    </View>
  );
};

export default EnhancedVideoPlayer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  loadingSurface: {
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 200,
  },
  progressBar: {
    marginTop: 16,
    width: 150,
  },
  playerSurface: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  noVideoContainer: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCard: {
    borderRadius: 12,
    marginBottom: 16,
  },
  videoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  videoTitle: {
    flex: 1,
    fontWeight: 'bold',
    marginRight: 12,
  },
  controlsSurface: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  navButton: {
    borderRadius: 8,
  },
  disabledButton: {
    opacity: 0.5,
  },
  playlistPreview: {
    borderRadius: 12,
  },
  playlistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  playlistModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  playlistModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  playlistContent: {
    padding: 16,
  },
  videoItem: {
    marginBottom: 12,
    borderRadius: 12,
  },
  selectedVideoItem: {
    elevation: 4,
  },
  videoItemContent: {
    padding: 12,
  },
  videoItemHeader: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  videoItemTitle: {
    lineHeight: 20,
  },
});