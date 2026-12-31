
import { View, Text, StyleSheet, Image } from "react-native";

const Index = () => {
  return (
    <View style={styles.container}>
      
      <View style={styles.card}>
        
        <Image
          source={{
            uri: "https://i.pravatar.cc/300",
          }}
          style={styles.profileImage}
        />

        <Text style={styles.name}>
          
        </Text>

        <Text style={styles.role}>
          React Native Developer
        </Text>

        <Text style={styles.description}>
          I am learning Expo and building my first mobile application.
        </Text>

        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.number}>12</Text>
            <Text style={styles.label}>Projects</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.number}>500</Text>
            <Text style={styles.label}>Followers</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.number}>8</Text>
            <Text style={styles.label}>Skills</Text>
          </View>
        </View>

      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#1F2937",
    width: "100%",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  role: {
    fontSize: 16,
    color: "#38BDF8",
    marginTop: 5,
  },

  description: {
    fontSize: 14,
    color: "#D1D5DB",
    textAlign: "center",
    marginTop: 15,
    lineHeight: 22,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 25,
  },

  stat: {
    alignItems: "center",
  },

  number: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },

  label: {
    color: "#9CA3AF",
    fontSize: 12,
    marginTop: 5,
  },
});

export default Index;
