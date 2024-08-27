            var debug = 1; //change to 1 for debug console logs
            // Ex: debugPrint("Helloworld"); ==> console: Helloworld
            // \n character is included
            function debugPrint(message) {
                if (debug) {
                    console.log(message);
                }
            }
            // Define log_num and user_num here
            const logNum = "LOG-12345"; // Replace with the actual log number
            const userName = "USER-67890"; // Replace with the actual user name
            function submitForm() {
                const form = document.getElementById('uploadForm');
                const formData = new FormData(form);

                // Append additional fields to FormData object
                formData.append('log_num', logNum);
                formData.append('user_num', userName);

                fetch('upload.php', {
                        method: 'POST',
                        body: formData
                    })
                    .then(response => response.text())
                    .then(result => {
                        console.log('Success:', result);
                        if (result.includes("Required fields are missing.")) {
                            debugPrint("Log Num = " + logNum);
                            debugPrint("User Name = " + userName);
                            debugPrint("Image = ");
                            debugPrint(formData.get('image') ? 'File selected' : 'No file selected');
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });
            }
            // Fetch and display image based on logNum
            function fetchImage() {
                fetch(`serve-image.php?log_num=${logNum}`)
                    .then(response => response.blob())
                    .then(blob => {
                        const url = URL.createObjectURL(blob);
                        document.getElementById('imageDisplay').src = url;
                        document.getElementById('downloadLink').href = url;
                    })
                    .catch(error => {
                        console.error('Error:', error);
                    });
            }

            // Call fetchImage on page load
            window.onload = fetchImage;
