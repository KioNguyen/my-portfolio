"use client";

import { useCallback } from "react";

import { Button } from "@/components/ui/button";

const TestPage = () => {
  const handleFetchQuote = useCallback(() => {
    void fetch("/api/typing/300")
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="bg-AAprimary flex h-screen items-center justify-center">
      <Button type="button" variant="outline" onClick={handleFetchQuote}>
        Test
      </Button>
    </div>
  );
};

export default TestPage;
