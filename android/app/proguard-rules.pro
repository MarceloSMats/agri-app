# Keep JavaScript interface bridge methods and annotations intact under R8
-keepattributes JavascriptInterface, *Annotation*
-keepclassmembers class com.marcelosmats.agriinsight.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
