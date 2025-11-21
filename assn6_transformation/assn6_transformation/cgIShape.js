class cgIShape {
    constructor () {
        this.points = [];
        this.bary = [];
        this.indices = [];
    }
    
    addTriangle (x0,y0,z0,x1,y1,z1,x2,y2,z2) {
        var nverts = this.points.length / 4;
        
        // push first vertex
        this.points.push(x0);  this.bary.push (1.0);
        this.points.push(y0);  this.bary.push (0.0);
        this.points.push(z0);  this.bary.push (0.0);
        this.points.push(1.0);
        this.indices.push(nverts);
        nverts++;
        
        // push second vertex
        this.points.push(x1); this.bary.push (0.0);
        this.points.push(y1); this.bary.push (1.0);
        this.points.push(z1); this.bary.push (0.0);
        this.points.push(1.0);
        this.indices.push(nverts);
        nverts++
        
        // push third vertex
        this.points.push(x2); this.bary.push (0.0);
        this.points.push(y2); this.bary.push (0.0);
        this.points.push(z2); this.bary.push (1.0);
        this.points.push(1.0);
        this.indices.push(nverts);
        nverts++;
    }
}

class Cube extends cgIShape {
    
    constructor (subdivisions) {
        super();
        this.makeCube (subdivisions);
    }
    
    makeCube (subdivisions)  {
        
        // fill in your cube code here.

        var step = 1.0 / subdivisions;

        // Front face (+z)
        for (var i = 0; i < subdivisions; i++) {
            for (var j = 0; j < subdivisions; j++) {
                var p0_x = i * step - 0.5, p0_y = j * step - 0.5;
                var p1_x = (i + 1) * step - 0.5, p1_y = j * step - 0.5;
                var p2_x = (i + 1) * step - 0.5, p2_y = (j + 1) * step - 0.5;
                var p3_x = i * step - 0.5, p3_y = (j + 1) * step - 0.5;
                this.addTriangle(p0_x, p0_y, 0.5, p1_x, p1_y, 0.5, p2_x, p2_y, 0.5);
                this.addTriangle(p0_x, p0_y, 0.5, p2_x, p2_y, 0.5, p3_x, p3_y, 0.5);
            }
        }

        // Back face (-z)
        for (var i = 0; i < subdivisions; i++) {
            for (var j = 0; j < subdivisions; j++) {
                var p0_x = i * step - 0.5, p0_y = j * step - 0.5;
                var p1_x = (i + 1) * step - 0.5, p1_y = j * step - 0.5;
                var p2_x = (i + 1) * step - 0.5, p2_y = (j + 1) * step - 0.5;
                var p3_x = i * step - 0.5, p3_y = (j + 1) * step - 0.5;
                this.addTriangle(-p0_x, p0_y, -0.5, -p1_x, p1_y, -0.5, -p2_x, p2_y, -0.5);
                this.addTriangle(-p0_x, p0_y, -0.5, -p2_x, p2_y, -0.5, -p3_x, p3_y, -0.5);
            }
        }

        // Top face (+y)
        for (var i = 0; i < subdivisions; i++) {
            for (var j = 0; j < subdivisions; j++) {
                var p0_x = i * step - 0.5, p0_z = j * step - 0.5;
                var p1_x = (i + 1) * step - 0.5, p1_z = j * step - 0.5;
                var p2_x = (i + 1) * step - 0.5, p2_z = (j + 1) * step - 0.5;
                var p3_x = i * step - 0.5, p3_z = (j + 1) * step - 0.5;
                this.addTriangle(p0_x, 0.5, -p0_z, p1_x, 0.5, -p1_z, p2_x, 0.5, -p2_z);
                this.addTriangle(p0_x, 0.5, -p0_z, p2_x, 0.5, -p2_z, p3_x, 0.5, -p3_z);
            }
        }

        // Bottom face (-y)
        for (var i = 0; i < subdivisions; i++) {
            for (var j = 0; j < subdivisions; j++) {
                var p0_x = i * step - 0.5, p0_z = j * step - 0.5;
                var p1_x = (i + 1) * step - 0.5, p1_z = j * step - 0.5;
                var p2_x = (i + 1) * step - 0.5, p2_z = (j + 1) * step - 0.5;
                var p3_x = i * step - 0.5, p3_z = (j + 1) * step - 0.5;
                this.addTriangle(p0_x, -0.5, p0_z, p1_x, -0.5, p1_z, p2_x, -0.5, p2_z);
                this.addTriangle(p0_x, -0.5, p0_z, p2_x, -0.5, p2_z, p3_x, -0.5, p3_z);
            }
        }
        
        // Right face (+x)
        for (var i = 0; i < subdivisions; i++) {
            for (var j = 0; j < subdivisions; j++) {
                var p0_z = i * step - 0.5, p0_y = j * step - 0.5;
                var p1_z = (i + 1) * step - 0.5, p1_y = j * step - 0.5;
                var p2_z = (i + 1) * step - 0.5, p2_y = (j + 1) * step - 0.5;
                var p3_z = i * step - 0.5, p3_y = (j + 1) * step - 0.5;
                this.addTriangle(0.5, p0_y, -p0_z, 0.5, p1_y, -p1_z, 0.5, p2_y, -p2_z);
                this.addTriangle(0.5, p0_y, -p0_z, 0.5, p2_y, -p2_z, 0.5, p3_y, -p3_z);
            }
        }

        // Left face (-x)
        for (var i = 0; i < subdivisions; i++) {
            for (var j = 0; j < subdivisions; j++) {
                var p0_z = i * step - 0.5, p0_y = j * step - 0.5;
                var p1_z = (i + 1) * step - 0.5, p1_y = j * step - 0.5;
                var p2_z = (i + 1) * step - 0.5, p2_y = (j + 1) * step - 0.5;
                var p3_z = i * step - 0.5, p3_y = (j + 1) * step - 0.5;
                this.addTriangle(-0.5, p0_y, p0_z, -0.5, p1_y, p1_z, -0.5, p2_y, p2_z);
                this.addTriangle(-0.5, p0_y, p0_z, -0.5, p2_y, p2_z, -0.5, p3_y, p3_z);
            }
        }
    }
}


class Cylinder extends cgIShape {

    constructor (radialdivision,heightdivision) {
        super();
        this.makeCylinder (radialdivision,heightdivision);
    }
    
    makeCylinder (radialdivision,heightdivision){

        // fill in your cylinder code here

        var radius = 0.5;
        var height = 1.0;
        var angleStep = 360.0 / radialdivision;
        var heightStep = height / heightdivision;

        // Top and Bottom Caps
        for (var i = 0; i < radialdivision; i++) {
            var angle1 = radians(i * angleStep);
            var angle2 = radians((i + 1) * angleStep);
            var p1_x = radius * Math.cos(angle1), p1_z = radius * Math.sin(angle1);
            var p2_x = radius * Math.cos(angle2), p2_z = radius * Math.sin(angle2);
            this.addTriangle(0, height / 2, 0, p1_x, height / 2, p1_z, p2_x, height / 2, p2_z);
            this.addTriangle(0, -height / 2, 0, p2_x, -height / 2, p2_z, p1_x, -height / 2, p1_z);
        }
        
        // Cylindrical Wall
        for (var i = 0; i < radialdivision; i++) {
            var angle1 = radians(i * angleStep), angle2 = radians((i + 1) * angleStep);
            var x1 = radius * Math.cos(angle1), z1 = radius * Math.sin(angle1);
            var x2 = radius * Math.cos(angle2), z2 = radius * Math.sin(angle2);

            for (var j = 0; j < heightdivision; j++) {
                var y_bottom = -height / 2 + j * heightStep;
                var y_top = -height / 2 + (j + 1) * heightStep;
                this.addTriangle(x1, y_bottom, z1, x2, y_bottom, z2, x2, y_top, z2);
                this.addTriangle(x1, y_bottom, z1, x2, y_top, z2, x1, y_top, z1);
            }
        }
    }
}

class Cone extends cgIShape {

    constructor (radialdivision, heightdivision) {
        super();
        this.makeCone (radialdivision, heightdivision);
    }
    
    
    makeCone (radialdivision, heightdivision) {
    
        // Fill in your cone code here.

        var radius = 0.5;
        var height = 1.0;
        var angleStep = 360.0 / radialdivision;

        // Base of the cone
        for (var i = 0; i < radialdivision; i++) {
            var angle1 = radians(i * angleStep), angle2 = radians((i + 1) * angleStep);
            var p1_x = radius * Math.cos(angle1), p1_z = radius * Math.sin(angle1);
            var p2_x = radius * Math.cos(angle2), p2_z = radius * Math.sin(angle2);
            this.addTriangle(0, -height/2, 0, p2_x, -height/2, p2_z, p1_x, -height/2, p1_z);
        }

        // Conical Surface
        for (var i = 0; i < radialdivision; i++) {
            var angle1 = radians(i * angleStep), angle2 = radians((i + 1) * angleStep);
            var x1 = radius * Math.cos(angle1), z1 = radius * Math.sin(angle1);
            var x2 = radius * Math.cos(angle2), z2 = radius * Math.sin(angle2);
            this.addTriangle(0, height/2, 0, x1, -height/2, z1, x2, -height/2, z2);
        }
    }
}
    
class Sphere extends cgIShape {

    constructor (slices, stacks) {
        super();
        this.makeSphere (slices, stacks);
    }
    
    makeSphere (slices, stacks) {

        // fill in your sphere code here

        var radius = 0.5;

        for (var j = 0; j < stacks; j++) {
            var phi1 = (j / stacks) * Math.PI, phi2 = ((j + 1) / stacks) * Math.PI;
            for (var i = 0; i < slices; i++) {
                var theta1 = (i / slices) * 2 * Math.PI, theta2 = ((i + 1) / slices) * 2 * Math.PI;

                var x1 = radius * Math.sin(phi1) * Math.cos(theta1), y1 = radius * Math.cos(phi1), z1 = radius * Math.sin(phi1) * Math.sin(theta1);
                var x2 = radius * Math.sin(phi1) * Math.cos(theta2), y2 = radius * Math.cos(phi1), z2 = radius * Math.sin(phi1) * Math.sin(theta2);
                var x3 = radius * Math.sin(phi2) * Math.cos(theta1), y3 = radius * Math.cos(phi2), z3 = radius * Math.sin(phi2) * Math.sin(theta1);
                var x4 = radius * Math.sin(phi2) * Math.cos(theta2), y4 = radius * Math.cos(phi2), z4 = radius * Math.sin(phi2) * Math.sin(theta2);

                if (j > 0) { this.addTriangle(x1, y1, z1, x2, y2, z2, x4, y4, z4); }
                if (j < stacks - 1) { this.addTriangle(x1, y1, z1, x4, y4, z4, x3, y3, z3); }
            }
        }
    }

}


function radians(degrees)
{
  var pi = Math.PI;
  return degrees * (pi/180);
}

