(function () {
  "use strict";
  // URL of the backend server
  const libraryURL = "http://localhost:5000/library";
  const app = angular.module("writeApp", []);
  // Define the controller for writing books
  app.controller("WriteController", function ($scope, $http) {
    $scope.book = { title:"", author:"", publisher:"", yearPublished:"", isbn:"" };
    $scope.status = "";

    $scope.clear = function () {
      $scope.book = { title:"", author:"", publisher:"", yearPublished:"", isbn:"" };
      $scope.status = "";
    };
    // Function to submit a new book record to the server
    $scope.submit = function () {
    
      $http.post(libraryURL + "/write-record", $scope.book)
        .then(function (res) {
          if (res.data && res.data.msg === "SUCCESS") {
            $scope.status = "Record saved!";
            $scope.clear();
          } else {
            $scope.status = "Save failed.";
          }
        })
        .catch(function (err) {
          $scope.status = "Save failed: " + ((err.data && err.data.error) ? err.data.error : "Server error");
        });
    };
  });
})();
