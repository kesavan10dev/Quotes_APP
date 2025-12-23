import { useEffect, useState } from "react";
import { StatusBar, View, Text, Pressable, ActivityIndicator } from "react-native";

export default function Index() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchQuote = async() => {
    try {
      setLoading(true);
      const res = await fetch("https://zenquotes.io/api/random");
      const data = await res.json();
      if (data && data.length > 0) {
        setQuote(data[0].q);
        setAuthor(data[0].a);
      } else {
        setQuote("Could not fetch quote. Try again.");
        setAuthor("");
      }
    } catch (err) {
      setQuote("Something went wrong!!");
      setAuthor("");
      console.log("Error fetching quote", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (

    <View className="bg-black flex-1 justify-center items-center">

      <StatusBar barStyle="light-content" />

      <View className=" border-4 border-white rounded-2xl px-8 py-6 mx-[7%] gap-4">

        {loading ? (
          <ActivityIndicator size="large" color="white" />
        ) : (
          <>
            <Text className="text-white text-center text-3xl font-extrabold">
              “{quote}”
            </Text>

            {author !== "" && (
              <Text className="text-white text-center text-xl font-bold pt-3">
                —— {author} ——
              </Text>
            )}
          </>
        )}

        <Pressable
          className="bg-white p-3 rounded-2xl"
          onPress={fetchQuote}
          disabled={loading}
        >
          <Text className={loading ? "font-extrabold px-6" : "font-extrabold text-center"}>
            {loading ? "Loading..." : "Refresh"}
          </Text>
        </Pressable>

      </View>
    </View>
  );
}
