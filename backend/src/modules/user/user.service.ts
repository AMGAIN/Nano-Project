import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {

    getTestUser(){
        return {
            "name": "Suraj",
            "College": "Everest Engineering College"
        }
    }
}
