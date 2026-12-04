
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() {
      return request.auth != null;
    }

    function isAdmin() {
      return signedIn() && request.auth.token.admin == true;
    }

    function isTeacher() {
      return signedIn() && request.auth.token.teacher == true;
    }

    function isStudent() {
      return signedIn() && request.auth.token.student == true;
    }

    function isRoomMember(roomId) {
      return signedIn() &&
        exists(/databases/$(database)/documents/rooms/$(roomId)/members/$(request.auth.uid));
    }

    // User profiles
    match /users/{userId} {
      allow read: if signedIn() &&
        (request.auth.uid == userId || isAdmin());

      allow create: if signedIn() &&
        request.auth.uid == userId &&
        request.resource.data.keys().hasOnly([
          'displayName',
          'email',
          'createdAt'
        ]);

      allow update, delete: if isAdmin();
    }

    // Chat rooms
    match /rooms/{roomId} {
      allow read: if isAdmin() || isRoomMember(roomId);
      allow create, update, delete: if isAdmin();

      match /members/{memberId} {
        allow read: if isAdmin() ||
          (signedIn() && request.auth.uid == memberId) ||
          isRoomMember(roomId);

        allow write: if isAdmin();
      }

      match /messages/{messageId} {
        allow read: if isAdmin() || isRoomMember(roomId);

        allow create: if isRoomMember(roomId) &&
          request.resource.data.senderId == request.auth.uid &&
          request.resource.data.keys().hasOnly([
            'senderId',
            'text',
            'createdAt'
          ]) &&
          request.resource.data.text is string &&
          request.resource.data.text.size() > 0 &&
          request.resource.data.text.size() <= 2000;

        allow update: if false;

        allow delete: if isAdmin() ||
          (isRoomMember(roomId) &&
           resource.data.senderId == request.auth.uid);
      }
    }

    // School announcements and news
    match /posts/{postId} {
      allow read: if isAdmin() ||
        (signedIn() && resource.data.published == true);

      allow create, update, delete: if isAdmin();
    }

    // Timetables
    match /timetables/{entryId} {
      allow read: if signedIn();
      allow create, update, delete: if isAdmin();
    }

    // Assignments
    match /assignments/{assignmentId} {
      allow read: if isAdmin() ||
        (signedIn() && (
          isTeacher() ||
          isStudent()
        ));

      allow create: if isAdmin() ||
        (isTeacher() &&
         request.resource.data.createdBy == request.auth.uid);

      allow update, delete: if isAdmin() ||
        (isTeacher() &&
         resource.data.createdBy == request.auth.uid);

      match /submissions/{studentId} {
        allow create: if isStudent() &&
          request.auth.uid == studentId;

        allow read: if isAdmin() ||
          (signedIn() && (
            request.auth.uid == studentId ||
            isTeacher()
          ));

        allow update, delete: if isAdmin();
      }
    }

    // Default deny
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
