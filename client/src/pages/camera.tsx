import { useState, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Camera, Upload, X, Leaf, AlertCircle, CheckCircle2, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import emptyStateImage from "@assets/generated_images/Empty_state_camera_upload_2e493b2b.png";
import type { PhotoAnalysis } from "@shared/schema";

export default function CameraPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<PhotoAnalysis | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/photo-analysis", {});
    },
    onSuccess: (data: PhotoAnalysis) => {
      setAnalysis(data);
      toast({
        title: "Analysis Complete",
        description: `Identified as ${data.plantName} with ${data.confidence}% confidence`,
      });
    },
    onError: () => {
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze the image. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    analyzeMutation.mutate();
  };

  const handleReset = () => {
    setSelectedImage(null);
    setAnalysis(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          Plant Camera
        </h1>
        <p className="text-muted-foreground text-lg">
          Identify plants and diagnose issues with AI-powered image analysis
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upload Photo</CardTitle>
            <CardDescription>
              Take or upload a clear photo of your plant
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!selectedImage ? (
              <div
                className="border-2 border-dashed border-border rounded-lg p-12 text-center hover-elevate cursor-pointer transition-all"
                onClick={() => fileInputRef.current?.click()}
                data-testid="button-upload-area"
              >
                <img src={emptyStateImage} alt="Upload" className="w-48 h-48 mx-auto opacity-50 mb-4" />
                <Camera className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">Click to upload or take a photo</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Supported formats: JPG, PNG, HEIC
                </p>
                <Button variant="outline" data-testid="button-select-file">
                  <Upload className="w-4 h-4 mr-2" />
                  Select File
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  data-testid="input-file"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={selectedImage}
                    alt="Selected plant"
                    className="w-full h-auto"
                    data-testid="img-preview"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-2 right-2"
                    onClick={handleReset}
                    data-testid="button-remove-image"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <Button
                  onClick={handleAnalyze}
                  disabled={analyzeMutation.isPending}
                  className="w-full"
                  data-testid="button-analyze"
                >
                  {analyzeMutation.isPending ? (
                    <>Analyzing...</>
                  ) : (
                    <>
                      <Leaf className="w-4 h-4 mr-2" />
                      Analyze Plant
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>
              AI-powered plant identification and health assessment
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!analysis ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                  <Leaf className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">
                  Upload and analyze a photo to see results
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold" data-testid="text-plant-name">{analysis.plantName}</h3>
                    <Badge variant="secondary" data-testid="badge-confidence">
                      {analysis.confidence}% confident
                    </Badge>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    {analysis.healthStatus === "healthy" ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                        Health Status
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5 text-destructive" />
                        Health Issues
                      </>
                    )}
                  </h4>
                  {analysis.healthStatus === "healthy" ? (
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                      <p className="text-sm" data-testid="text-health-status">
                        Your plant appears healthy! No issues detected.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {analysis.issues?.map((issue: string, index: number) => (
                        <div key={index} className="bg-destructive/5 border border-destructive/20 rounded-lg p-3">
                          <p className="text-sm">{issue}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5" />
                    Care Recommendations
                  </h4>
                  <ul className="space-y-2">
                    {analysis.recommendations?.map((rec: string, index: number) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm"
                        data-testid={`text-recommendation-${index}`}
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" data-testid="button-save-library">
                    Save to Library
                  </Button>
                  <Button variant="outline" className="flex-1" data-testid="button-ask-question">
                    Ask Question
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tips for Best Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-medium">Clear Lighting</h4>
              <p className="text-sm text-muted-foreground">
                Use natural daylight for best color accuracy
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-medium">Focus on Details</h4>
              <p className="text-sm text-muted-foreground">
                Capture leaves, flowers, or problem areas clearly
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-primary" />
              </div>
              <h4 className="font-medium">Multiple Angles</h4>
              <p className="text-sm text-muted-foreground">
                Upload several photos for more accurate diagnosis
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
